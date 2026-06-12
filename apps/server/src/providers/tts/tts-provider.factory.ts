import { Injectable } from '@nestjs/common'
import { config } from '../../config/config.js'
import { TTSProvider } from './tts-provider.interface.js'
import { MsEdgeTTSProvider } from './msedge-tts.provider.js'
import { MiMoTTSProvider } from './mimo-tts.provider.js'

@Injectable()
export class TTSProviderFactory {
  constructor(
    private readonly msedge: MsEdgeTTSProvider,
    private readonly mimo: MiMoTTSProvider,
  ) {}

  getProvider(): TTSProvider {
    switch (config.ttsProvider) {
      case 'mimo':
        return this.mimo
      case 'msedge-tts':
      default:
        return this.msedge
    }
  }
}
