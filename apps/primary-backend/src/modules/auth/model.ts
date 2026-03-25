// Model define the data structure and validation for the request and response
import { t, type UnwrapSchema } from "elysia";

export const AuthModel = {
  signInBody: t.Object({
    email: t.String(),
    password: t.String(),
  }),
  signInResponse: t.Object({
    email: t.String(),
    message: t.Literal("signed in successfully"),
  }),
  signInInvalid: t.Literal("Invalid username or password"),
  signInUserExists: t.Object({
    error: t.String(),
  }),
} as const;

// Optional, cast all model to TypeScript type
export type AuthModel = {
  [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]>;
};
