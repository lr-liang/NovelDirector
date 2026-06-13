import axios from 'axios'

const client = axios.create({ baseURL: '/api' })

export async function generateTTS(text: string, voice?: string, style?: string, voiceDescription?: string): Promise<string> {
  const response = await client.post('/tts', { text, voice, style, voiceDescription }, { responseType: 'blob' })
  const blob: Blob = response.data
  const contentType = String(response.headers['content-type'] || 'audio/mpeg')
  const typedBlob = blob.type ? blob : new Blob([await blob.arrayBuffer()], { type: contentType })
  return URL.createObjectURL(typedBlob)
}
