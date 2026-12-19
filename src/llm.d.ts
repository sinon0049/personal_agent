export interface LLMResponseMessage {
    role: 'assistant';
    content: string;
    thinking?: string;
}

export interface LLMRequestMessage {
    role: string;
    content: string;
}

export interface LLMClient {
    chat(messages: LLMRequestMessage[]): Promise<LLMResponseMessage>
}