import { startCli } from "./cli.js";
import { Agent } from "./agent.js";
import { OllamaClient } from "./ollama-client.js";

const client = new OllamaClient()
const agent = new Agent(client)

startCli(agent)