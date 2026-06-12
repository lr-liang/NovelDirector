import { defineStore } from 'pinia'
import { ref } from 'vue'
import { generateText } from '../api/ai'

export const useAiStore = defineStore('ai', () => {
  const loading = ref(false)
  const error = ref('')
  const topic = ref('')
  const style = ref('自然流畅')

  async function generate(voiceStyle?: string): Promise<string> {
    loading.value = true
    error.value = ''
    try {
      const content = await generateText(topic.value, style.value, voiceStyle)
      return content
    } catch (e: any) {
      error.value = e.message || e.response?.data?.error || '文案生成失败'
      return ''
    } finally {
      loading.value = false
    }
  }

  return { loading, error, topic, style, generate }
})
