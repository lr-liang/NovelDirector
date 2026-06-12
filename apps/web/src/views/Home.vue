<script setup lang="ts">
import { useAiStore } from '../stores/ai'
import { useTtsStore } from '../stores/tts'
import TopicInput from '../components/TopicInput.vue'
import VoiceSelector from '../components/VoiceSelector.vue'
import StyleSelector from '../components/StyleSelector.vue'
import AudioPlayer from '../components/AudioPlayer.vue'
import DownloadButton from '../components/DownloadButton.vue'
import TextEditor from '../components/TextEditor.vue'
import { ref, computed, onMounted } from 'vue'

const aiStore = useAiStore()
const ttsStore = useTtsStore()
const editorRef = ref<InstanceType<typeof TextEditor>>()
const speechText = computed(() => editorRef.value?.text?.trim() || '')

// 文风选项
const writingStyles = [
  { value: '自然流畅', label: '自然流畅' },
  { value: '演讲稿', label: '演讲稿' },
  { value: '小说', label: '小说' },
  { value: '视频解说', label: '视频解说' },
  { value: '情感文案', label: '情感文案' },
  { value: '新闻播报', label: '新闻播报' },
]

onMounted(() => { ttsStore.loadConfig() })

// 步骤 ①：AI 生成文案 → 填入步骤 ②
async function handleGenerateText() {
  const content = await aiStore.generate(ttsStore.selectedStyle || undefined)
  if (content && editorRef.value) {
    editorRef.value.setText(content)
  }
}

// 步骤 ③：生成语音
async function handleGenerateSpeech() {
  if (!speechText.value) return
  await ttsStore.generateSpeech(speechText.value)
}
</script>

<template>
  <div class="pipeline">
    <!-- ① 输入内容 -->
    <section class="step">
      <div class="step-header">
        <span class="step-num">①</span>
        <span class="step-title">输入内容</span>
      </div>
      <div class="step-body">
        <TopicInput />
        <div class="row">
          <div class="field">
            <label>文风</label>
            <div class="select-wrap">
              <select v-model="aiStore.style">
                <option v-for="s in writingStyles" :key="s.value" :value="s.value">
                  {{ s.label }}
                </option>
              </select>
            </div>
          </div>
          <button
            class="btn btn-primary"
            :disabled="!aiStore.topic.trim() || aiStore.loading"
            @click="handleGenerateText()"
          >
            {{ aiStore.loading ? '生成中...' : 'AI 生成文案' }}
          </button>
        </div>
        <Transition name="fade">
          <div class="error" v-if="aiStore.error">{{ aiStore.error }}</div>
        </Transition>
      </div>
    </section>

    <!-- ② 文案 -->
    <section class="step">
      <div class="step-header">
        <span class="step-num">②</span>
        <span class="step-title">文案</span>
        <span class="step-hint">AI 生成 或 直接粘贴</span>
      </div>
      <div class="step-body">
        <TextEditor ref="editorRef" />
      </div>
    </section>

    <!-- ③ 配音 -->
    <section class="step">
      <div class="step-header">
        <span class="step-num">③</span>
        <span class="step-title">配音</span>
      </div>
      <div class="step-body">
        <!-- 音色模式切换（仅 MiMo） -->
        <div class="voice-mode" v-if="ttsStore.ttsProvider === 'mimo'">
          <div class="mode-tabs">
            <button
              :class="['mode-tab', { active: ttsStore.voiceMode === 'preset' }]"
              @click="ttsStore.voiceMode = 'preset'"
            >预设音色</button>
            <button
              :class="['mode-tab', { active: ttsStore.voiceMode === 'design' }]"
              @click="ttsStore.voiceMode = 'design'"
            >文字描述音色</button>
          </div>
        </div>

        <!-- 预设音色模式 -->
        <div v-if="ttsStore.voiceMode === 'preset'" class="preset-voice">
          <VoiceSelector />
          <StyleSelector />
        </div>

        <!-- 文字描述音色模式 -->
        <div v-else class="design-voice">
          <textarea
            v-model="ttsStore.voiceDescription"
            placeholder="描述音色特征，例如：一位年迈的老先生，语速缓慢而沉稳，嗓音略带沙哑和沧桑感..."
            rows="3"
          ></textarea>
        </div>

        <!-- 操作按钮 -->
        <div class="actions">
          <button
            class="btn btn-primary"
            :disabled="!speechText || ttsStore.loading"
            @click="handleGenerateSpeech()"
          >
            {{ ttsStore.loading ? '合成中...' : '生成语音' }}
          </button>
          <DownloadButton />
        </div>

        <Transition name="fade">
          <div class="error" v-if="ttsStore.error">{{ ttsStore.error }}</div>
        </Transition>

        <!-- 播放器 -->
        <AudioPlayer />
      </div>
    </section>
  </div>
</template>

<style scoped>
.pipeline {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* 步骤卡片 */
.step {
  background: #1c1c1e;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  overflow: hidden;
}

.step-header {
  padding: 18px 24px 0;
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.step-num {
  font-size: 14px;
  color: #0071e3;
  font-weight: 600;
}

.step-title {
  font-size: 17px;
  font-weight: 600;
  color: #f5f5f7;
  letter-spacing: -0.2px;
}

.step-hint {
  font-size: 12px;
  color: #636366;
  margin-left: auto;
}

.step-body {
  padding: 18px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 行布局 */
.row {
  display: flex;
  gap: 12px;
  align-items: flex-end;
}

.row .field {
  flex: 1;
}

/* 表单元素 */
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

label {
  color: #86868b;
  font-size: 13px;
}

.select-wrap {
  position: relative;
}

.select-wrap::after {
  content: '';
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-top: 5px solid #86868b;
  pointer-events: none;
}

select {
  width: 100%;
  appearance: none;
  -webkit-appearance: none;
  background: #2c2c2e;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  color: #f5f5f7;
  padding: 8px 32px 8px 12px;
  font-size: 13px;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s;
}

select:focus {
  border-color: #0071e3;
}

/* 按钮 */
.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s, opacity 0.15s;
  white-space: nowrap;
}

.btn-primary {
  background: #0071e3;
  color: #fff;
}

.btn-primary:hover:not(:disabled) {
  background: #0077ed;
}

.btn-primary:disabled {
  opacity: 0.4;
  cursor: default;
}

/* 音色模式切换 */
.voice-mode {
  margin-bottom: 4px;
}

.mode-tabs {
  display: inline-flex;
  gap: 2px;
  background: #2c2c2e;
  border-radius: 8px;
  padding: 2px;
}

.mode-tab {
  padding: 6px 14px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: #86868b;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.mode-tab:hover {
  color: #f5f5f7;
}

.mode-tab.active {
  background: #3a3a3c;
  color: #f5f5f7;
}

/* 文字描述音色 */
.design-voice textarea {
  width: 100%;
  background: #2c2c2e;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  color: #f5f5f7;
  padding: 12px 14px;
  font-size: 14px;
  resize: vertical;
  outline: none;
  font-family: inherit;
  transition: border-color 0.2s;
  line-height: 1.5;
}

.design-voice textarea:focus {
  border-color: #0071e3;
}

.design-voice textarea::placeholder {
  color: #636366;
}

/* 操作区 */
.actions {
  display: flex;
  gap: 12px;
}

.actions .btn-primary {
  flex: 1;
}

/* 错误 */
.error {
  background: rgba(255, 59, 48, 0.1);
  border: 1px solid rgba(255, 59, 48, 0.2);
  color: #ff6b6b;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 13px;
}

/* 动画 */
.fade-enter-active {
  transition: all 0.3s ease;
}

.fade-leave-active {
  transition: all 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(6px);
}
</style>
