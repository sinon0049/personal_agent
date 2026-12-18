import type { LLMClient, LLMRequestMessage } from "../types/llm.js";

export class Agent {
    client: LLMClient
    messages: LLMRequestMessage[]

    constructor(client: LLMClient){
        this.client = client
        this.messages = []
    }

    async run(question: string): Promise<string> {
        const { messages } = this
        messages.push({
            role: 'user',
            content: question
        })
        const answer = await this.client.chat(messages)
        messages.push({
            role: answer.role,
            content: answer.content
        })
        return answer.content
    }
}
