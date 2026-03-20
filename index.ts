import { createOpenAI } from "@ai-sdk/openai";
import { streamText } from "ai";

function writeAndFlush(token: string): Promise<void> {
  return new Promise((resolve, reject) => {
    process.stdout.write(token, (error) => {
      if (error) {
        reject(error);
        return;
      }
      resolve();
    });
  });
}

async function main() {
  const client = createOpenAI({
    apiKey: process.env.MIXLAYER_API_KEY,
    baseURL: "https://models.mixlayer.ai/v1",
  });

  const result = streamText({
    // model: client.chat("meta/llama3.1-8b-instruct-free"),
    // model: client.chat("qwen/qwen3.5-9b"),
    // model: client.chat("qwen/qwen3.5-35b-a3b"),
    // model: client.chat("qwen/qwen3.5-27b"),
    // model: client.chat("qwen/qwen3.5-397b-a17b"),
    // model: client.chat("qwen/qwen3.5-122b-a10b"),
    model: client.chat("qwen/qwen3.5-397b-a17b"),
    prompt:
      "Can you write a supabase schema for a blog post management system?",
  });

  for await (const token of result.textStream) {
    await writeAndFlush(token);
  }

  await writeAndFlush("\n");
}

main().catch(console.error);
