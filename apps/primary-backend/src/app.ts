import { Elysia } from "elysia";
import { auth } from "./modules/auth";
import { api } from "./modules/api";
import { model } from "./modules/models";
import { payments } from "./modules/onRamp";
import { cors } from "@elysiajs/cors";

export const app = new Elysia()
  .use(cors())
  .use(auth)
  .use(api)
  .use(model)
  .use(payments)
  .get("/", () => "Hello Elysia");

export type App = typeof app;
