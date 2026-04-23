import { NextResponse } from "next/server";
import { connectMongoDB } from "../../../../lib/mongodb";
import User from "../../../../models/user";
import bcrypt from "bcryptjs";

export async function POST(req) {
    try {
        // 1. ดึงข้อมูลจาก Request ออกมาให้หมดก่อน (ดึงครั้งเดียว)
        const { name, email, phone, password } = await req.json();

        // 2. เช็คว่ากรอกข้อมูลครบไหม
        if (!name || !email || !password || !phone) {
            return NextResponse.json({ message: "All fields are required" }, { status: 400 });
        }

        // 3. เชื่อมต่อฐานข้อมูล
        await connectMongoDB();

        // 4. เช็คว่ามี User นี้อยู่ในระบบหรือยัง (เช็คตรงนี้เลย ไม่ต้อง fetch ไปที่อื่น)
        const userExists = await User.findOne({ email });
        if (userExists) {
            return NextResponse.json({ message: "User already exists" }, { status: 400 });
        }

        // 5. เข้ารหัสรหัสผ่าน
        const hashedPassword = await bcrypt.hash(password, 10);

        // 6. บันทึกลง Database
        await User.create({ name, email, phone, password: hashedPassword });

        return NextResponse.json({ message: "User registered" }, { status: 201 });

    } catch (error) {
        console.error("Registration Error:", error);
        return NextResponse.json({ 
            message: "An error occurred while registering the user.",
            error: error.message 
        }, { status: 500 });
    }
}