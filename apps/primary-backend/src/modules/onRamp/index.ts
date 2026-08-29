import Elysia from "elysia";
import jwt from "@elysiajs/jwt";
import { PaymentsService } from "./service";
import { PaymentsModel } from "./model";

export const payments = new Elysia({ prefix: "payments" })
  .use(
    jwt({
      name: "jwt",
      secret: process.env.JWT_SECRET ?? "secr3t",
    }),
  )
  .resolve(async ({ jwt, cookie: { auth }, status }) => {
    const decoded = await jwt.verify(auth.value as string);
    // console.log(decoded);

    if (!decoded || typeof decoded.id !== "string") {
      return status(401);
    }

    return {
      userId: decoded.id,
    };
  })
  .post(
    "/on-ramp",
    async ({ userId, status }) => {
      try {
        await PaymentsService.onRamp(userId);

        return {
          message: "Transaction Successful",
        };
      } catch (err) {
        return status(400, {
          error: "Transaction Failed",
        });
      }
    },
    {
      response: {
        200: PaymentsModel.onRampTransactionResponseSchema,
        400: PaymentsModel.onRampTransactionErrorSchema,
      },
    },
  );
