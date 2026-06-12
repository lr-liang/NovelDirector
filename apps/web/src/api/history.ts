import axios from 'axios'

const client = axios.create({ baseURL: '/api/history' })

export interface HistoryItem {
  id: number
  topic: string
  style: string
  voice: string
  content: string
  audioUrl: string | null
  createdAt: string
}

export async function getHistory(): Promise<HistoryItem[]> {
  const response = await client.get('/')
  return response.data
}

export async function deleteHistory(id: number): Promise<void> {
  await client.delete(`/${id}`)
}
