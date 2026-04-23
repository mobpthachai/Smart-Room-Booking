import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectMongoDB } from "../../../../../lib/mongodb";
import User from "../../../../../models/user";
import bcrypt from "bcryptjs";

export const authOptions = {
    providers: [
        CredentialsProvider({
            name: 'credentials',
            credentials: {},
            async authorize(credentials) {
                const { email, password } = credentials;

                try {
                    await connectMongoDB();
                    const user = await User.findOne({ email });

                    if (!user) return null;

                    const passwordMatch = await bcrypt.compare(password, user.password);
                    if (!passwordMatch) return null;

                    // คืนค่า user ออกไปเพื่อให้ jwt callback นำไปใช้ต่อ
                    return {
                        id: user._id,
                        name: user.name,
                        email: user.email,
                        role: user.role // มั่นใจว่าใน DB มีฟิลด์ role นะครับ
                    };

                } catch (error) {
                    console.log("Error during authorization:", error);
                    return null;
                }
            }
        })
    ],
    // ขยับ callbacks เข้ามาอยู่ใน authOptions
    callbacks: {
        async jwt({ token, user }) {
            // ถ้าเป็นการ login ครั้งแรก user จะมีค่า เราก็นำ role มาเก็บไว้ใน token
            if (user) {
                token.role = user.role;
            }
            return token;
        },
        async session({ session, token }) {
            // นำ role จาก token มาใส่ใน session เพื่อให้หน้าบ้าน (useSession) เรียกใช้ได้
            if (session.user) {
                session.user.role = token.role;
            }
            return session;
        }
    },
    session: {
        strategy: "jwt",
    },
    secret: process.env.NEXTAUTH_SECRET,
    pages: {
        signIn: "/login"
    }
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };