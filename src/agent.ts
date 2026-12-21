import type { LLMClient, LLMRequestMessage, LLMResponseMessage } from "./llm.js";
import { functions } from "./function.js";

export class Agent {
    client: LLMClient
    messages: LLMRequestMessage[]

    constructor(client: LLMClient){
        this.client = client
        this.messages = []
    }

    async run(question: string) {
        const { messages, client } = this
        try {
            let answer: LLMResponseMessage;
            messages.push({
                role: 'user',
                content: question
            })

            while(true) {
                answer = await client.chat(messages)

                if(!answer.tool_calls?.length) {
                    break
                }

                for(let tool_call of answer.tool_calls) {
                    const { function: { name, arguments: args }} = tool_call
                    console.log(`Tool call: ${name}`)

                    const fn = functions[name]

                    if(!fn) {
                        messages.push({ 
                            role: 'tool',
                            tool_name: name,
                            content: 'Unknown tool' 
                        })
                        continue
                    }

                    const result = await fn(args)
                    messages.push({ 
                        role: 'tool',
                        tool_name: name,
                        content: typeof result === 'string' ? result : JSON.stringify(result)
                    })
                }
            }
            return answer.content
        } catch (error) {
            messages.pop()
            throw error
        }
    }
}
