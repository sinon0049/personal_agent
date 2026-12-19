import { startCli } from "./cli/interactive.js";
import { Agent } from "../src/agent/agent.js"
import { OllamaClient } from "./llm/ollama-client.js";

const client = new OllamaClient()
const agent = new Agent(client)

startCli(agent)