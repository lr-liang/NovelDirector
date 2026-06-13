import dotenv from 'dotenv'

dotenv.config({ path: '../../.env' })

export const config = {
  port: Number(process.env.SERVER_PORT) || 9000,

  // AI — 兼容所有 OpenAI 接口的 LLM（DeepSeek、MiMo、OpenRouter、OpenAI 等）
  aiApiKey: process.env.AI_API_KEY || '',
  aiBaseUrl: process.env.AI_BASE_URL || 'https://api.deepseek.com/v1',
  aiModel: process.env.AI_MODEL || 'deepseek-chat',

  // TTS Provider (msedge-tts | mimo)
  ttsProvider: process.env.TTS_PROVIDER || 'msedge-tts',
  ttsApiKey: process.env.TTS_API_KEY || '',
  ttsApiUrl: process.env.TTS_API_URL || 'https://api.xiaomimimo.com/v1/chat/completions',
  ttsModel: process.env.TTS_MODEL || 'mimo-v2.5-tts',
  ttsVoiceDesignModel: process.env.TTS_VOICE_DESIGN_MODEL || 'mimo-v2.5-tts-voicedesign',

  // Database
  databaseUrl: process.env.DATABASE_URL || 'file:./dev.db',
}
