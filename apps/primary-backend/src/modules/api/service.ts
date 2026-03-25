import prisma from "db";
import { ApiKeyModel } from "./model";

export abstract class ApiKeyService {
  static createRandomKey(): string {
    let prefix = "s1-or-v1-";

    let randomAlphabets = "dhafjknewr8yhcnamnfdjwehcbd2dsdfas";

    const suffixLength = 20;

    for (let i = 0; i < suffixLength; ++i) {
      console.log(randomAlphabets[i]);
      prefix +=
        randomAlphabets[Math.floor(Math.random() * randomAlphabets.length)];
    }

    return prefix;
  }

  static async createApiKey({
    name,
    userId,
  }: {
    name: string;
    userId: string;
  }): Promise<{
    apiKey?: string;
    error?: Error;
  }> {
    const apiKey = ApiKeyService.createRandomKey();

    try {
      await prisma.apiKeys.create({
        data: {
          apiKey: apiKey,
          name: name,
          userId: userId,
        },
      });
    } catch (err) {
      console.error(err);
      return {
        error: new Error("Api key Creation Failed"),
      };
    }

    return {
      apiKey: apiKey,
    };
  }

  static async getApiKeys(userId: string) {
    let keys = await prisma.apiKeys.findMany({
      where: {
        userId: userId,
        deleted: false,
      },
    });

    return keys.map((key) => {
      return {
        id: key.id,
        name: key.name,
        apiKey: key.apiKey,
        lastUsed: key.lastUsed,
        creditsConsumed: key.creditsConsumed,
        disabled: key.disabled,
      };
    });
  }

  static async updateApiKey(
    apiKeyId: number,
    userId: string,
    disabled: boolean,
  ) {
    await prisma.apiKeys.update({
      where: {
        userId: userId,
        id: apiKeyId,
      },
      data: {
        disabled,
      },
    });
  }

  static async deleteApiKey(userId: string, apiKeyId: number) {
    await prisma.apiKeys.update({
      where: {
        userId: userId,
        deleted: false,
        id: apiKeyId,
      },
      data: {
        deleted: true,
      },
    });
  }
}
