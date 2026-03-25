// Service handles business logic, decoupled from Elysia controller
import { status } from "elysia";

import prisma from "db";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { UserScalarFieldEnum } from "db/generated/prisma/internal/prismaNamespace";

// If a class doesn't need to store a property,
// you can use an `abstract class` to avoid class allocation

const ON_RAMP_AMOUNT = 1000;

export abstract class PaymentsService {
  static async onRamp(userId: string) {
    await prisma.$transaction([
      prisma.user.update({
        where: {
          id: userId,
        },
        data: {
          credits: {
            increment: ON_RAMP_AMOUNT,
          },
        },
      }),
      prisma.onRampTransactions.create({
        data: {
          user_id: userId,
          amount: ON_RAMP_AMOUNT,
          status: "Success",
        },
      }),
    ]);
  }

  static async getModels() {
    const models = await prisma.model.findMany({});

    return models.map((model) => {
      return {
        id: model.id,
        slug: model.slug,
        name: model.name,
      };
    });
  }

  static async getProviders() {
    const providers = await prisma.provider.findMany({});

    return providers.map((provider) => {
      return {
        id: provider.id,
        name: provider.name,
      };
    });
  }

  static async getModelProviders(modelId: number) {
    const modelProviders = await prisma.modelProviderMapping.findMany({
      where: {
        model_id: modelId,
      },
      include: {
        provider: true,
      },
    });

    return modelProviders.map((modelProvider) => {
      return {
        id: modelProvider.id,
        providerId: modelProvider.provider_id,
        provider_name: modelProvider.provider.name,
        inputTokenCost: modelProvider.inputTokenCost,
        outputTokenCost: modelProvider.outputTokenCost,
      };
    });
  }

  //   static async signIn({ email, password }: AuthModel["signInBody"]): Promise<{
  //     userId?: string;
  //     error?: string;
  //   }> {
  //     // check if the user is already in db
  //     let foundUser;
  //     try {
  //       foundUser = await prisma.user.findFirst({
  //         where: {
  //           email: email,
  //         },
  //       });
  //     } catch (err) {
  //       return {
  //         error: "Error in db ",
  //       };
  //     }

  //     if (!foundUser) {
  //       return {
  //         error: "User already exists",
  //       };
  //     }

  //     let matchedPassword = await bcrypt.compare(password, foundUser.password);
  //     if (!matchedPassword) {
  //       return {
  //         error: "Wrong Password",
  //       };
  //     }

  //     return {
  //       userId: foundUser.id,
  //     };
  //   }

  //   static async signUp({ email, password }: AuthModel["signInBody"]): Promise<{
  //     userId?: string;
  //     error?: string;
  //   }> {
  //     // body validation is done already
  //     // email and password is here

  //     // hash the password
  //     const hashedPassword = await bcrypt.hash(password, 7);

  //     try {
  //       // store the email and password in db; right now using plain text
  //       const user = await prisma.user.create({
  //         data: {
  //           email: email,
  //           password: hashedPassword,
  //         },
  //       });

  //       return {
  //         userId: user.id,
  //       };
  //     } catch (err) {
  //       console.error(err);
  //       return {
  //         error: "SignUp Unsuccesful",
  //       };
  //     }
  //   }
}
