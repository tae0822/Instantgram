import { addUser } from "@/service/user";
import NextAuth, { NextAuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"

export const authOptions : NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID || '',
      clientSecret: process.env.GOOGLE_SECRET || '',
    }),
  ],

  callbacks: {
     async signIn({user, user:{id, name, image, email} }) {
      console.log(user)
        if(!email) return false;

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

