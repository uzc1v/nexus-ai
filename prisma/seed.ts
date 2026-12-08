import { PrismaClient, Role, Plan } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create AI Providers
  const gemini = await prisma.aIProvider.upsert({
    where: { name: "google" },
    update: {},
    create: {
      name: "google",
      displayName: "Google Gemini",
      apiBaseUrl: "https://generativelanguage.googleapis.com",
      isActive: true,
    },
  });

  const openai = await prisma.aIProvider.upsert({
    where: { name: "openai" },
    update: {},
    create: {
      name: "openai",
      displayName: "OpenAI",
      apiBaseUrl: "https://api.openai.com/v1",
      isActive: true,
    },
  });

  // Create AI Models
  const models = [
    {
      providerId: gemini.id,
      modelId: "gemini-2.0-flash",
      displayName: "Gemini 2.0 Flash",
      description: "Fast and efficient model for everyday tasks",
      isFree: true,
      maxTokens: 8192,
      contextWindow: 1000000,
      costPer1kInput: 0,
      costPer1kOutput: 0,
      dailyLimit: 50,
    },
    {
      providerId: gemini.id,
      modelId: "gemini-1.5-pro",
      displayName: "Gemini 1.5 Pro",
      description: "Advanced reasoning and long context",
      isFree: false,
      maxTokens: 8192,
      contextWindow: 2000000,
      costPer1kInput: 0.00125,
      costPer1kOutput: 0.005,
    },
    {
      providerId: openai.id,
      modelId: "gpt-4o-mini",
      displayName: "GPT-4o Mini",
      description: "Affordable and capable model",
      isFree: true,
      maxTokens: 16384,
      contextWindow: 128000,
      costPer1kInput: 0.00015,
      costPer1kOutput: 0.0006,
      dailyLimit: 30,
    },
    {
      providerId: openai.id,
      modelId: "gpt-4o",
      displayName: "GPT-4o",
      description: "Most advanced multimodal model",
      isFree: false,
      maxTokens: 16384,
      contextWindow: 128000,
      costPer1kInput: 0.0025,
      costPer1kOutput: 0.01,
    },
  ];

  for (const model of models) {
    await prisma.aIModel.upsert({
      where: {
        providerId_modelId: {
          providerId: model.providerId,
          modelId: model.modelId,
        },
      },
      update: {},
      create: model,
    });
  }

  // Create Admin User
  const adminEmail = process.env.ADMIN_EMAIL || "admin@nexusai.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMeSecure123!";
  const hashedPassword = await bcrypt.hash(adminPassword, 12);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      name: "Admin",
      email: adminEmail,
      password: hashedPassword,
      role: Role.ADMIN,
      plan: Plan.PRO,
      credits: 10000,
      emailVerified: new Date(),
    },
  });

  await prisma.userSettings.upsert({
    where: { userId: admin.id },
    update: {},
    create: {
      userId: admin.id,
      language: "en",
      theme: "system",
    },
  });

  await prisma.subscription.upsert({
    where: { userId: admin.id },
    update: {},
    create: {
      userId: admin.id,
      plan: Plan.PRO,
      status: "active",
    },
  });

  // Create sample announcement
  await prisma.announcement.create({
    data: {
      title: "Welcome to NEXUS AI",
      content: "Your AI workspace is ready. Explore chat, writing tools, code assistant and more.",
      isActive: true,
      authorId: admin.id,
    },
  });

  console.log("✅ Seed completed");
  console.log(`Admin email: ${adminEmail}`);
  console.log(`Admin password: ${adminPassword}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
