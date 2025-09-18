import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { db } from "@/server/db";
import { env } from "@/env";

export const auth = betterAuth({
    database: prismaAdapter(db, {
        provider: "postgresql"
    }),
    emailAndPassword: {
        enabled: true,
        minPasswordLength: 4,
        requireEmailVerification: false
    },
    account: {
        updateAccountOnSignIn: true,
        accountLinking: {
            enabled: true,
            trustedProviders: ["email-password"],
        },
    },
    trustedOrigins: [env.BASE_URL],
});