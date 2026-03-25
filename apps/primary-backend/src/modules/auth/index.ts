// Controller (HTTP adapter) eg. routing, request validation
// You can define another Controller that is not tied with Elysia
import { Elysia } from "elysia";

import { Auth } from "./service";
import { AuthModel } from "./model";
import { jwt } from "@elysiajs/jwt";

export const auth = new Elysia({ prefix: "/auth" })
  .use(
    jwt({
      name: "jwt",
      secret: process.env.JWT_SECRET ?? "secr3t",
    }),
  )
  .post(
    "/sign-in",
    async ({ body, jwt, cookie: { auth }, status }) => {
      const response = await Auth.signIn(body);

      if ("error" in response) {
        status(400, {
          error: response.error ?? "",
        });
      }

      if (!response.userId) {
        return status(400, {
          error: "SignIn unsuccessful",
        });
      }

      const value = await jwt.sign({
        id: response.userId,
      });

      auth.set({
        value,
        httpOnly: true,
        maxAge: 7 * 86400,
      });

      return {
        email: body.email,
        message: "signed in successfully",
      };
    },
    {
      body: AuthModel.signInBody,
      // response is optional, use to enforce return type
      response: {
        200: AuthModel.signInResponse,
        400: AuthModel.signInUserExists,
      },
    },
  )
  .post(
    "sign-up",
    async ({ body, jwt, cookie: { auth }, status }) => {
      const response = await Auth.signUp(body);

      console.log(response);

      if (response.error) {
        return status(400, {
          error: response.error,
        });
      }

      if (!response.userId) {
        return status(400, {
          error: "SignUp Unsuccesful",
        });
      }

      const value = await jwt.sign({
        id: response.userId,
      });

      auth.set({
        value,
        httpOnly: true,
        maxAge: 7 * 86400,
      });

      return {
        email: body.email,
        message: "signed in successfully",
      };
    },
    {
      body: AuthModel.signInBody,
      // response is optional, use to enforce return type
      response: {
        200: AuthModel.signInResponse,
        400: AuthModel.signInUserExists,
      },
    },
  );
