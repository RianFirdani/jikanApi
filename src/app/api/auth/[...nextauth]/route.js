import NextAuth from "next-auth"
import gitHubAuth from "next-auth/providers/github"

export const authOption = {
    providers : [
        gitHubAuth({
            clientId : process.env.CLIENT_ID,
            clientSecret : process.env.CLIENT_SECRET
        })
    ],
    secret : process.env.NEXTAUTH_MY_SECRET
}

const handler = NextAuth(authOption)
export {handler as GET , handler as POST}