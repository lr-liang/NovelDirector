import { Injectable } from '@nestjs/common'
import { config } from '../../config/config.js'
import { MsEdgeTTSProvider } from '../../providers/tts/msedge-tts.provider.js'
import { MiMoTTSProvider } from '../../providers/tts/mimo-tts.provider.js'
import type { TTSResult } from '../../providers/tts/tts-provider.interface.js'

const msedge = new MsEdgeTTSProvider()
const mimo = new MiMoTTSProvider()

@Injectable()
export class TtsService {
  isMimo(): boolean {
    return config.ttsProvider === 'mimo'
  }

  async synthesize(text: string, voice?: string, style?: string, voiceDescription?: string): Promise<TTSResult> {
    if (this.isMimo()) {
      return mimo.synthesize(text, voice || '冰糖', style, voiceDescription)
    }
    return msedge.synthesize(text, voice || 'zh-CN-XiaoxiaoNeural')
  }
}
