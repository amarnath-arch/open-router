import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.join(__dirname, "../.env"),
});

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  // Create multiple users

  await prisma.$transaction([
    prisma.company.createMany({
      data: [
        { name: "OpenAI", website: "https://chat.com" },
        { name: "Google", website: "https://gemini.google.com" },
        { name: "Anthropic", website: "https://claude.ai" },
      ],
      skipDuplicates: true,
    }),
    prisma.model.createMany({
      data: [
        { name: "OpenAI: GPT-5.4", slug: "openai/gpt-5.4", company_id: 1 },
        {
          name: "OpenAI: GPT-5.3-Codex",
          slug: "openai/gpt-5.3-codex",
          company_id: 1,
        },
        {
          name: "OpenAI: GPT-5 Nano",
          slug: "openai/gpt-5-nano",
          company_id: 1,
        },
        {
          name: "Google: Gemini 2.5 Flash",
          slug: "google/gemini-2.5-flash",
          company_id: 2,
        },
        {
          name: "Google: Gemini 2.5 Pro",
          slug: "google/gemini-2.5-pro",
          company_id: 2,
        },
        {
          name: "Anthropic: Claude Sonnet 4.6",
          slug: "anthropic/claude-sonnet-4.6",
          company_id: 3,
        },
        {
          name: "Anthropic: Claude Opus 4.6",
          slug: "anthropic/claude-opus-4.6",
          company_id: 3,
        },
      ],
      skipDuplicates: true,
    }),
    prisma.provider.createMany({
      data: [
        { name: "Google API", website: "https://aistudio.google.com" },
        { name: "Claude API", website: "https://claude.ai" },
        { name: "Open AI", website: "https://api.chat.com" },
      ],
      skipDuplicates: true,
    }),
    prisma.modelProviderMapping.createMany({
      data: [
        { model_id: 1, provider_id: 3, inputTokenCost: 0, outputTokenCost: 0 },
        { model_id: 2, provider_id: 3, inputTokenCost: 0, outputTokenCost: 0 },
        { model_id: 3, provider_id: 3, inputTokenCost: 0, outputTokenCost: 0 },
        { model_id: 4, provider_id: 1, inputTokenCost: 0, outputTokenCost: 0 },
        { model_id: 5, provider_id: 1, inputTokenCost: 0, outputTokenCost: 0 },
        { model_id: 6, provider_id: 2, inputTokenCost: 0, outputTokenCost: 0 },
        { model_id: 7, provider_id: 2, inputTokenCost: 0, outputTokenCost: 0 },
      ],
      skipDuplicates: true,
    }),
  ]);

  console.log("Seed data inserted!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
