import OpenAI from 'openai'
import { config } from '../../config/config.js'
import { getSystemPromptProvider } from './system-prompt.provider.js'
import type { AIProvider } from './ai-provider.interface.js'

export class LLMProvider implements AIProvider {
  private client = new OpenAI({
    apiKey: config.aiApiKey,
    baseURL: config.aiBaseUrl,
  })
  private promptProvider = getSystemPromptProvider()

  async generateText(prompt: string, style: string, voiceStyle?: string): Promise<string> {
    const response = await this.client.chat.completions.create({
      model: config.aiModel,
      messages: [
        { role: 'system', content: this.promptProvider.build(style, voiceStyle) },
        { role: 'user', content: prompt },
      ],
    })
    return response.choices[0].message.content || ''
  }

  async *streamText(prompt: string, style: string, voiceStyle?: string): AsyncGenerator<string> {
    const stream = await this.client.chat.completions.create({
      model: config.aiModel,
      messages: [
        { role: 'system', content: this.promptProvider.build(style, voiceStyle) },
        { role: 'user', content: prompt },
      ],
      stream: true,
    })

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content
      if (content) yield content
    }
  }
}
