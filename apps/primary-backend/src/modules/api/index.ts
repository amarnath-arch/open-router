import Elysia from "elysia";
import { ApiKeyModel } from "./model";
import jwt from "@elysiajs/jwt";
import { ApiKeyService } from "./service";

export const api = new Elysia({ prefix: "apiKeys" })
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
    "/",
    async ({ body, userId, status }) => {
      const name = body.name;
      const response = await ApiKeyService.createApiKey({ name, userId });

      if (response.error || !response.apiKey) {
        return status(411, {
          error: "Key creation unsuccessful",
        });
      }

      return {
        name: name,
        apiKey: response.apiKey,
      };
    },
    {
      body: ApiKeyModel.createApiKeySchema,
      response: {
        200: ApiKeyModel.createApiKeyResponseSchema,
        411: ApiKeyModel.createApiKeyResponseErrorSchema,
      },
    },
  )
  .get(
    "/",
    async ({ userId }) => {
      const response = await ApiKeyService.getApiKeys(userId);
      return response;
    },
    {
      response: {
        200: ApiKeyModel.getApiKeyResponseSchema,
      },
    },
  )
  .put(
    "/",
    async ({ userId, body, status }) => {
      try {
        await ApiKeyService.updateApiKey(body.apiKeyId, userId, !body.enable);
        return {
          message: "updated Api Key successfully",
        };
      } catch (err) {
        console.error(err);
        return status(411, {
          error: "updating Api key Unsuccessful",
        });
      }
    },
    {
      body: ApiKeyModel.updateApiKeySchema,
      response: {
        200: ApiKeyModel.updateApiKeyResponseSchema,
        411: ApiKeyModel.updateApiKeyErrorSchema,
      },
    },
  )
  .delete(
    "/:id",
    async ({ userId, params: { id }, status }) => {
      try {
        await ApiKeyService.deleteApiKey(userId, Number(id));
        return {
          message: "Deleted Api Key Sucessfully",
        };
      } catch (err) {
        console.error(err);
        return status(411, {
          error: "Deleting Api Key Unsucessfull",
        });
      }
    },
    {
      response: {
        200: ApiKeyModel.deleteApiKeyResponseSchema,
        411: ApiKeyModel.deleteApiKeyErrorSchema,
      },
    },
  );
