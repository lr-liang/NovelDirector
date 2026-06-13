export interface AIProvider {
  generateText(prompt: string, style: string, voiceStyle?: string): Promise<string>
  streamText(prompt: string, style: string, voiceStyle?: string): AsyncGenerator<string>
}
