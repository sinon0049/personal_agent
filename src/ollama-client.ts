import type { LLMClient, LLMRequestMessage, LLMResponseMessage } from './llm.js'
import { toolDefinitions } from './tools.js'

export class OllamaClient implements LLMClient {
    server: string
    model: string

    constructor() {
        this.server = process.env.HOST ?? ''
        this.model = process.env.model ?? ''
    }

    async chat(messages: LLMRequestMessage[]): Promise<LLMResponseMessage> {
        const { server, model } = this
        const response = await fetch(`${server}/chat`, {
            method: 'POST',
            body: JSON.stringify({
                model,
                messages,
                tools: toolDefinitions,
                stream: false,
            })
        })

        const data = await response.json()

        if (!response.ok) {
            throw new Error(data.error ?? `HTTP error: ${response.status}`)
        }

        if (!data.message) {
            throw new Error(`Invalid Ollama response: ${JSON.stringify(data)}`)
        }

        return data.message
    }
}