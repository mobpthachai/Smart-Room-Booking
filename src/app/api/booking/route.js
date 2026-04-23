import { NextResponse } from "next/server";
import { connectMongoDB } from "../../../../lib/mongodb";
import Room from "../../../../models/Room";
import Booking from "../../../../models/Booking"; // อย่าลืมสร้าง Model นี้ก่อนนะครับ
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route"; // Path ของไฟล์ config NextAuth

export async function POST(req) {
    try {
        await connectMongoDB();
        const { roomId } = await req.json();

        // 1. ดึงข้อมูล Session ในฝั่ง Server
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ message: "กรุณาเข้าสู่ระบบ" }, { status: 401 });
        }

        // 2. ค้นหาข้อมูลห้องก่อน เพื่อเอาชื่อห้อง (room.name) มาบันทึก
        const room = await Room.findById(roomId);
        if (!room) {
            return NextResponse.json({ message: "ไม่พบห้องประชุมนี้" }, { status: 404 });
        }

        // 3. สร้างข้อมูลการจองในคอลเลกชัน Booking
        await Booking.create({
            userEmail: session.user.email,
            userName: session.user.name,
            roomId: roomId,
            roomName: room.name,
            status: "confirmed"
        });

        // 4. อัปเดตสถานะห้องประชุมเป็น 'busy'
        const updatedRoom = await Room.findByIdAndUpdate(
            roomId,
            { status: "busy" },
            { new: true }
        );

        return NextResponse.json({ message: "จองสำเร็จ", room: updatedRoom }, { status: 200 });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: "Error", error: error.message }, { status: 500 });
    }
}