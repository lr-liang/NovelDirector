import { Injectable } from '@nestjs/common'
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts'
import type { TTSProvider, TTSResult } from './tts-provider.interface.js'

@Injectable()
export class MsEdgeTTSProvider implements TTSProvider {
  async synthesize(text: string, voice: string, _style?: string, _voiceDescription?: string): Promise<TTSResult> {
    const tts = new MsEdgeTTS()
    await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3)

    const { audioStream } = tts.toStream(text)
    const chunks: Buffer[] = []

    await new Promise<void>((resolve, reject) => {
      audioStream.on('data', (chunk: Buffer) => chunks.push(chunk))
      audioStream.on('end', resolve)
      audioStream.on('error', reject)
    })

    tts.close()
    return {
      buffer: Buffer.concat(chunks),
      contentType: 'audio/mpeg',
      extension: 'mp3',
    }
  }
}
