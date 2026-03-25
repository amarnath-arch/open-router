// Model define the data structure and validation for the request and response
import { t, type UnwrapSchema } from "elysia";

export const ModelsModel = {
  getModelsResponseSchema: t.Array(
    t.Object({
      name: t.String(),
      id: t.Number(),
      slug: t.String(),
    }),
  ),
  getProvidersResponseSchema: t.Array(
    t.Object({
      name: t.String(),
      id: t.Number(),
    }),
  ),

  getModelProvidersResponseSchema: t.Array(
    t.Object({
      id: t.Number(),
      providerId: t.Number(),
      provider_name: t.String(),
      inputTokenCost: t.Number(),
      outputTokenCost: t.Number(),
    }),
  ),

  getModelsErrorSchema: t.Object({
    error: t.Literal("Error Finding the Models"),
  }),

  getProvidersErrorSchema: t.Object({
    error: t.Literal("Error Finding the Providers"),
  }),

  getModelProvidersErrorSchema: t.Object({
    error: t.Literal("Error Finding the Providers for this model"),
  }),

  //   signInBody: t.Object({
  //     email: t.String(),
  //     password: t.String(),
  //   }),
  //   signInResponse: t.Object({
  //     email: t.String(),
  //     message: t.Literal("signed in successfully"),
  //   }),
  //   signInInvalid: t.Literal("Invalid username or password"),
  //   signInUserExists: t.Object({
  //     error: t.String(),
  //   }),
} as const;

// Optional, cast all ModelsModel to TypeScript type
export type ModelsModel = {
  [k in keyof typeof ModelsModel]: UnwrapSchema<(typeof ModelsModel)[k]>;
};
