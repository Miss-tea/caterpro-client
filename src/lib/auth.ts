import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { createAuthMiddleware, APIError } from "better-auth/api";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const client = new MongoClient(process.env.MONGODB_URI!);
client.on("topologyClosed", () => { (client as any).topology = undefined; });

export const auth = betterAuth({
  database: mongodbAdapter(client.db(process.env.DB_NAME), { client }),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  socialProviders: {
    google: { clientId: process.env.GOOGLE_CLIENT_ID!, clientSecret: process.env.GOOGLE_CLIENT_SECRET! },
  },
  user: {
    additionalFields: {
      role: { type: "string", defaultValue: "customer", input: false },
      status: { type: "string", defaultValue: "active", input: false },
      phone: { type: "string", required: false },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;
      if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(ctx.body.password))
        throw new APIError("BAD_REQUEST", { message: "Use 8+ characters with upper, lower and a number" });
    }),
  },
  plugins: [jwt()],
});
