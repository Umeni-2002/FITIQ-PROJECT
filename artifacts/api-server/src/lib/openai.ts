import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) {
  throw new Error("OPENAI_API_KEY is not set — add it to your Replit secrets.");
}

// NVIDIA AI API keys (nvapi-...) are OpenAI-compatible via a different base URL.
// Standard OpenAI keys (sk-...) use the default base URL.
const isNvidia = apiKey.startsWith("nvapi-");

export const openai = new OpenAI({
  apiKey,
  ...(isNvidia ? { baseURL: "https://integrate.api.nvidia.com/v1" } : {}),
});

// Model to use — nvidia keys use a llama model, openai keys use gpt-4o-mini
export const CHAT_MODEL = isNvidia
  ? "meta/llama-3.1-8b-instruct"
  : "gpt-4o-mini";
