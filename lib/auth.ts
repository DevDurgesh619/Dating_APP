
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import prisma from "./prisma";

export const auth = betterAuth({
     baseURL: process.env.AUTH_BASE_URL!,
    database:prismaAdapter(prisma, {

    provider: 'postgresql',

  }),

    emailAndPassword:{

        enabled:true

    },

    socialProviders:{

        github:{

            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,

        }

    },
    plugins:[nextCookies()]

})
