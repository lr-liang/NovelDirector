import { Injectable } from '@nestjs/common'
import axios from 'axios'
import { config } from '../../config/config.js'
import type { TTSProvider, TTSResult } from './tts-provider.interface.js'

// msedge voice name → MiMo voice name
const VOICE_MAP: Record<string, string> = {
  'zh-CN-XiaoxiaoNeural': '冰糖',
  'zh-CN-YunxiNeural': '苏打',
  'zh-CN-YunjianNeural': '白桦',
  'zh-CN-XiaoyiNeural': '茉莉',
}

@Injectable()
export class MiMoTTSProvider implements TTSProvider {
  async synthesize(text: string, voice: string, style?: string, voiceDescription?: string): Promise<TTSResult> {
    const format = 'wav'

    // voicedesign 模式：用文字描述音色
    if (voiceDescription) {
      return this.synthesizeWithDesign(text, voiceDescription, format)
    }

    // 预设音色模式
    return this.synthesizeWithPreset(text, voice, style, format)
  }

  private async synthesizeWithDesign(text: string, voiceDescription: string, format: string): Promise<TTSResult> {
    const messages = [
      { role: 'user', content: voiceDescription },
      { role: 'assistant', content: text },
    ]
    const response = await axios.post(
      config.mimoApiUrl,
      {
        model: 'mimo-v2.5-tts-voicedesign',
        messages,
        audio: { format },
      },
      {
        headers: {
          'api-key': config.mimoApiKey,
          'Content-Type': 'application/json',
        },
      },
    )

    const base64Data = response.data.choices?.[0]?.message?.audio?.data
    if (!base64Data) {
      throw new Error('MiMo TTS 返回数据中未找到音频')
    }

    return {
      buffer: Buffer.from(base64Data, 'base64'),
      contentType: `audio/${format}`,
      extension: format,
    }
  }

  private async synthesizeWithPreset(text: string, voice: string, style: string | undefined, format: string): Promise<TTSResult> {
    const mimoVoice = VOICE_MAP[voice] || voice || '冰糖'
    const messages: Array<{ role: string; content: string }> = []
    if (style) {
      messages.push({ role: 'user', content: style })
    }
    messages.push({ role: 'assistant', content: text })
    const response = await axios.post(
      config.mimoApiUrl,
      {
        model: 'mimo-v2.5-tts',
        messages,
        audio: { format, voice: mimoVoice },
      },
      {
        headers: {
          'api-key': config.mimoApiKey,
          'Content-Type': 'application/json',
        },
      },
    )

    const base64Data = response.data.choices?.[0]?.message?.audio?.data
    if (!base64Data) {
      throw new Error('MiMo TTS 返回数据中未找到音频')
    }

    return {
      buffer: Buffer.from(base64Data, 'base64'),
      contentType: `audio/${format}`,
      extension: format,
    }
  }
}
