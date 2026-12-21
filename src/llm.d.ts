export interface LLMResponseMessage {
    role: 'assistant';
    content: string;
    thinking?: string;
    tool_calls?: ToolCall[]
}

export interface LLMRequestMessage {
    role: string;
    content: string;
    tool_name?: string;
}

export interface LLMClient {
    chat(messages: LLMRequestMessage[]): Promise<LLMResponseMessage>
}

export interface ToolCall {
    function: {
        name: string;
        arguments: Record<string, unknown>;
    }
}