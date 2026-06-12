import dotenv from 'dotenv'

dotenv.config({ path: '../../.env' })

export const config = {
  port: Number(process.env.PORT) || 3000,

  // AI — 兼容所有 OpenAI 接口的 LLM（DeepSeek、MiMo、OpenRouter、OpenAI 等）
  aiApiKey: process.env.AI_API_KEY || '',
  aiBaseUrl: process.env.AI_BASE_URL || 'https://api.deepseek.com/v1',
  aiModel: process.env.AI_MODEL || 'deepseek-chat',

  // TTS Provider (msedge-tts | mimo)
  ttsProvider: process.env.TTS_PROVIDER || 'msedge-tts',
  edgeTtsVoice: process.env.EDGE_TTS_VOICE || 'zh-CN-XiaoxiaoNeural',
  mimoApiKey: process.env.MIMO_API_KEY || '',
  mimoApiUrl: process.env.MIMO_API_URL || 'https://api.xiaomimimo.com/v1/chat/completions',

  // Database
  databaseUrl: process.env.DATABASE_URL || 'file:./dev.db',
}
