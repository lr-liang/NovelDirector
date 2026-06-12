export interface TTSResult {
  buffer: Buffer
  contentType: string
  extension: string
}

export interface TTSProvider {
  synthesize(text: string, voice: string, style?: string, voiceDescription?: string): Promise<TTSResult>
}
