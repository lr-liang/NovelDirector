import client from './client'

export interface AppConfig {
  ttsProvider: string
}

export async function getConfig(): Promise<AppConfig> {
  const response = await client.get('/config')
  return response.data
}
