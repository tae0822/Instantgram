import { addUser } from "@/service/user";
import NextAuth, { NextAuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"

export const authOptions : NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID || '',
      clientSecret: process.env.GOOGLE_SECRET || '',
    }),

    CredentialsProvider({
      id: "demo-login",
      name: "Demo Account",
      credentials: {},
      async authorize() {
        return {
          id: "105940576971274184987",
          name: "Demo User",
          email: "test.tae0822@gmail.com",
          image: "https://lh3.googleusercontent.com/a/ACg8ocIfd81Zy7GVecM8wF_xEAyuxwPTeoXBQ7zc_sl1bOjGboGgKg=s96-c"
        }
      }
    }),

  ],

  callbacks: {
     async signIn({user:{id, name, image, email} }) {
        if(!email) return false;

        if(email === 'test.tae0822@gmail.com') return true;

        await addUser({
          id,
          name: name || '',
          image,
          email,
          username: email.split('@')[0]
        })
      
        return true
    },
    async jwt({ token, user}) {
      if(user){
        token.id = user.id
      }
      if(user?.email === 'test.tae0822@gmail.com'){
        token.isDemo = true;
      }
      return token
    },
    async session({ session, token }) {
        const authUser = session?.user;
        if(authUser){
          session.user ={
            ...authUser,
            username: authUser.email?.split('@')[0] || '',
            id: token.id as string,
          }
        }
        return session
      },
    },
  
  pages: {
    signIn: '/auth/signin',
  },

 

}


const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }

