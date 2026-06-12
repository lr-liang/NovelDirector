import { defineStore } from 'pinia'
import { ref } from 'vue'
import { generateTTS } from '../api/tts'
import { getConfig } from '../api/config'

export const useTtsStore = defineStore('tts', () => {
  const loading = ref(false)
  const audioUrl = ref('')
  const error = ref('')
  const ttsProvider = ref('msedge-tts')

  // 预设音色模式
  const selectedVoice = ref('zh-CN-XiaoxiaoNeural')
  const selectedStyle = ref('')

  // 文字描述音色模式
  const voiceMode = ref<'preset' | 'design'>('preset')
  const voiceDescription = ref('')

  async function loadConfig() {
    try {
      const cfg = await getConfig()
      ttsProvider.value = cfg.ttsProvider
      selectedVoice.value = cfg.ttsProvider === 'mimo' ? '冰糖' : 'zh-CN-XiaoxiaoNeural'
    } catch {
      // 保持默认值
    }
  }

  async function generateSpeech(text: string) {
    loading.value = true
    error.value = ''
    if (audioUrl.value) {
      URL.revokeObjectURL(audioUrl.value)
      audioUrl.value = ''
    }
    try {
      const desc = voiceMode.value === 'design' ? voiceDescription.value : undefined
      audioUrl.value = await generateTTS(text, selectedVoice.value, selectedStyle.value || undefined, desc)
    } catch (e: any) {
      error.value = e.response?.data?.error || '语音生成失败'
    } finally {
      loading.value = false
    }
  }

  return {
    loading, audioUrl, error, ttsProvider,
    selectedVoice, selectedStyle,
    voiceMode, voiceDescription,
    loadConfig, generateSpeech,
  }
})
