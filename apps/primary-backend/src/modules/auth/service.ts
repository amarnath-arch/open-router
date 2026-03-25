// Service handles business logic, decoupled from Elysia controller
import { status } from "elysia";

import type { AuthModel } from "./model";
import { AuthModel as modelAuth } from "./model";
import prisma from "db";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

// If a class doesn't need to store a property,
// you can use an `abstract class` to avoid class allocation

export abstract class Auth {
  static async signIn({ email, password }: AuthModel["signInBody"]): Promise<{
    userId?: string;
    error?: string;
  }> {
    // check if the user is already in db
    let foundUser;
    try {
      foundUser = await prisma.user.findFirst({
        where: {
          email: email,
        },
      });
    } catch (err) {
      return {
        error: "Error in db ",
      };
    }

    if (!foundUser) {
      return {
        error: "User already exists",
      };
    }

    let matchedPassword = await bcrypt.compare(password, foundUser.password);
    if (!matchedPassword) {
      return {
        error: "Wrong Password",
      };
    }

    return {
      userId: foundUser.id,
    };
  }

  static async signUp({ email, password }: AuthModel["signInBody"]): Promise<{
    userId?: string;
    error?: string;
  }> {
    // body validation is done already
    // email and password is here

    // hash the password
    const hashedPassword = await bcrypt.hash(password, 7);

    try {
      // store the email and password in db; right now using plain text
      const user = await prisma.user.create({
        data: {
          email: email,
          password: hashedPassword,
        },
      });

      return {
        userId: user.id,
      };
    } catch (err) {
      console.error(err);
      return {
        error: "SignUp Unsuccesful",
      };
    }
  }
}
