import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

export const authOptions: any = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: { identifier: { type: "text" }, password: { type: "password" } },
      async authorize(credentials: any) {
        if (!credentials?.identifier || !credentials?.password) return null;
        
        const uri = process.env.MONGODB_URI || "";
        if (mongoose.connection.readyState === 0) await mongoose.connect(uri, { bufferCommands: false });
        const db = mongoose.connection.db;
        
        // Find the user
        const user = await db.collection("users").findOne({
          $or: [{ phone: credentials.identifier }, { fullName: credentials.identifier }]
        });
        if (!user) return null;
        
        // Verify password
        const isValid = await bcrypt.compare(credentials.password, user.passwordHash);
        if (!isValid) return null;
        
        // BLOCK PENDING USERS HERE (Safe, inside authorize)
        if (user.status !== "active") {
          throw new Error("Your account is pending approval. Please contact a Moderator.");
        }

        return { id: user._id.toString(), name: user.fullName, phone: user.phone, roles: user.roles, outstation: user.outstation };
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }: any) {
      if (user) { 
        token.id = user.id; 
        token.roles = user.roles; 
        token.outstation = user.outstation; 
        token.phone = user.phone; 
      }
      return token;
    },
    async session({ session, token }: any) {
      if (session.user) { 
        session.user.id = token.id; 
        session.user.roles = token.roles; 
        session.user.outstation = token.outstation; 
        session.user.phone = token.phone; 
      }
      return session;
    }
  },
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
  pages: { signIn: "/login" }
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
