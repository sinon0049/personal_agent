import type { LLMClient, LLMRequestMessage, LLMResponseMessage } from "../types/llm.js"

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
                stream: false
            })
        })

        if(!response.ok) {
            throw new Error(`HTTP error: ${response.status}`)
        }

        const data = await response.json()
        return data.message
    }
}