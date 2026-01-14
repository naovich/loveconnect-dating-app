import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";
import type { User } from "../../drizzle/schema";
import { sdk } from "./sdk";

export type TrpcContext = {
  req: CreateExpressContextOptions["req"];
  res: CreateExpressContextOptions["res"];
  user: User | null;
};

export async function createContext(opts: CreateExpressContextOptions): Promise<TrpcContext> {
  let user: User | null = null;

  try {
    user = await sdk.authenticateRequest(opts.req);
  } catch (error) {
    // Authentication is optional for public procedures.
    // For demo purposes, inject a mock demo user
    user = {
      id: 999,
      openId: "demo-user",
      name: "Utilisateur Démo",
      email: "demo@loveconnect.app",
      loginMethod: "demo",
      lastSignedIn: new Date(),
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
    } as User;
  }

  return {
    req: opts.req,
    res: opts.res,
    user,
  };
}
