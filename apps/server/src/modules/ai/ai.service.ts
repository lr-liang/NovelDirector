import { Injectable } from '@nestjs/common'
import { LLMProvider } from '../../providers/ai/llm.provider.js'

const llm = new LLMProvider()

@Injectable()
export class AiService {
  async generateText(prompt: string, style: string, voiceStyle?: string): Promise<string> {
    return llm.generateText(prompt, style, voiceStyle)
  }

  async *streamText(prompt: string, style: string, voiceStyle?: string): AsyncGenerator<string> {
    yield* llm.streamText(prompt, style, voiceStyle)
  }
}
