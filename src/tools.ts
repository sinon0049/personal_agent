export const toolDefinitions = [
    {
        type: 'function',
        function: {
            name: 'read_file',
            description: 'Read the content of a file within the workspace.',
            parameters: {
                type: 'object',
                required: ['path'],
                properties: {
                    path: { type: 'string', description: 'Relative path from the workspace root.' },
                },
            },
        },
    },
    {
        type: 'function',
        function: {
            name: 'list_file',
            description: 'List the contents of a folder within the workspace.',
            parameters: {
                type: 'object',
                required: ['path'],
                properties: {
                    path: { type: 'string', description: 'Relative path from the workspace root.' },
                },
            },
        },
    },
    {
        type: 'function',
        function: {
            name: 'write_file',
            description: 'Write a file by overwriting original content',
            parameters: {
                type: 'object',
                required: ['path'],
                properties: {
                    path: { type: 'string', description: 'Relative path from the workspace root.' },
                    content: { type: 'string', description: 'Content used to over write the file.' }
                },
            },
        },
    },
]