import readline from 'node:readline/promises'
import { Agent } from '../agent/agent.js';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

export const startCli = async (agent: Agent) => {
    while(true) {
        try {
            const prompt = await rl.question('Ask something...\nYou > ')

            if(!prompt.trim().length) {
                console.log('please type something')
                continue
            }

            const answer = await agent.run(prompt)
            console.log(answer)
        } catch (error) {
            console.log(error)
        }  
    }
};
