// Controller (HTTP adapter) eg. routing, request validation
// You can define another Controller that is not tied with Elysia
import { Elysia } from "elysia";

import { jwt } from "@elysiajs/jwt";
import { ModelService } from "./service";
import { ModelsModel } from "./model";

export const model = new Elysia({ prefix: "/models" })
  .get(
    "/",
    async ({ status }) => {
      try {
        const res = await ModelService.getModels();

        return res;
      } catch (err) {
        return status(400, {
          error: "Error Finding the Models",
        });
      }
    },
    {
      // response is optional, use to enforce return type
      response: {
        200: ModelsModel.getModelsResponseSchema,
        400: ModelsModel.getModelsErrorSchema,
      },
    },
  )
  .get(
    "/providers",
    async ({ status }) => {
      try {
        const res = await ModelService.getProviders();

        return res;
      } catch (err) {
        return status(400, {
          error: "Error Finding the Providers",
        });
      }
    },
    {
      // response is optional, use to enforce return type
      response: {
        200: ModelsModel.getProvidersResponseSchema,
        400: ModelsModel.getProvidersErrorSchema,
      },
    },
  )
  .get(
    "/:modelId/providers",
    async ({ params: { modelId }, status }) => {
      try {
        const res = await ModelService.getModelProviders(Number(modelId));

        return res;
      } catch (err) {
        return status(400, {
          error: "Error Finding the Providers for this model",
        });
      }
    },
    {
      // response is optional, use to enforce return type
      response: {
        200: ModelsModel.getModelProvidersResponseSchema,
        400: ModelsModel.getModelProvidersErrorSchema,
      },
    },
  );
