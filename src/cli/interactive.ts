import readline from 'node:readline/promises'
import { Agent } from '../agent/agent.js';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

export const startCli = async (agent: Agent) => {
    while(true) {
        const prompt = await rl.question('Ask something...\nYou > ')
        const answer = await agent.run(prompt)
        console.log(answer)
    }
};
