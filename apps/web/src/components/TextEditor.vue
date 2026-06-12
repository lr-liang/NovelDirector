<script setup lang="ts">
import { ref, computed } from 'vue'

const text = ref('')
const charCount = computed(() => text.value.length)
const copied = ref(false)

function setText(val: string) {
  text.value = val
}

async function copyText() {
  if (!text.value) return
  await navigator.clipboard.writeText(text.value)
  copied.value = true
  setTimeout(() => (copied.value = false), 1500)
}

defineExpose({ text, setText })
</script>

<template>
  <div class="text-editor">
    <textarea
      v-model="text"
      placeholder="请输入要转换为语音的文本..."
      rows="6"
    ></textarea>
    <div class="toolbar">
      <span class="char-count">{{ charCount }} 字</span>
      <button class="btn-copy" @click="copyText" :disabled="!text">
        {{ copied ? '已复制' : '复制' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.text-editor {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

textarea {
  width: 100%;
  min-height: 140px;
  background: #2c2c2e;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  color: #f5f5f7;
  padding: 14px;
  font-size: 15px;
  resize: vertical;
  outline: none;
  font-family: inherit;
  transition: border-color 0.2s;
  line-height: 1.5;
}

textarea:focus {
  border-color: #0071e3;
}

textarea::placeholder {
  color: #636366;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.char-count {
  color: #636366;
  font-size: 12px;
}

.btn-copy {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #86868b;
  padding: 4px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
  transition: border-color 0.2s, color 0.2s;
}

.btn-copy:hover:not(:disabled) {
  border-color: #0071e3;
  color: #f5f5f7;
}

.btn-copy:disabled {
  opacity: 0.3;
  cursor: default;
}
</style>
