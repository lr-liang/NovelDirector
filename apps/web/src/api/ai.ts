import axios from 'axios'

const client = axios.create({ baseURL: '/api/ai' })

export async function generateText(prompt: string, style?: string, voiceStyle?: string): Promise<string> {
  const response = await client.post('/generate', { prompt, style, voiceStyle })
  if (response.data.error) {
    throw new Error(response.data.error)
  }
  return response.data.content
}
