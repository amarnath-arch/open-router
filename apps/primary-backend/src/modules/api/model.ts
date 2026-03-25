import { t, type UnwrapSchema } from "elysia";

export const ApiKeyModel = {
  createApiKeySchema: t.Object({
    name: t.String(),
  }),

  createApiKeyResponseSchema: t.Object({
    name: t.String(),
    apiKey: t.String(),
  }),

  createApiKeyResponseErrorSchema: t.Object({
    error: t.Literal("Key creation unsuccessful"),
  }),

  getApiKeyResponseSchema: t.Array(
    t.Object({
      id: t.Number(),
      name: t.String(),
      apiKey: t.String(),
      creditsConsumed: t.Number(),
      lastUsed: t.Date(),
      disabled: t.Boolean(),
    }),
  ),

  updateApiKeySchema: t.Object({
    apiKeyId: t.Number(),
    enable: t.Boolean(),
  }),

  updateApiKeyResponseSchema: t.Object({
    message: t.Literal("updated Api Key successfully"),
  }),

  updateApiKeyErrorSchema: t.Object({
    error: t.Literal("updating Api key Unsuccessful"),
  }),

  // deleteApiKeySchema: t.Object({

  // })

  deleteApiKeyResponseSchema: t.Object({
    message: t.Literal("Deleted Api Key Sucessfully"),
  }),

  deleteApiKeyErrorSchema: t.Object({
    error: t.Literal("Deleting Api Key Unsucessfull"),
  }),
} as const;

// Optional, cast all model to TypeScript type
export type ApiKeyModel = {
  [k in keyof typeof ApiKeyModel]: UnwrapSchema<(typeof ApiKeyModel)[k]>;
};
