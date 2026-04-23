import { NextResponse } from "next/server";
import { connectMongoDB } from "../../../../../lib/mongodb";
import Room from "../../../../../models/Room";
import Booking from "../../../../../models/Booking";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";

export async function POST(req) {
    try {
        const session = await getServerSession(authOptions);

        // ตรวจสอบว่าเป็น Admin หรือไม่ (ต้องแก้ใน Model User ให้มี Role ก่อนนะครับ)
        if (!session || session.user.role !== "admin") {
            return NextResponse.json({ message: "Forbidden: Admin only" }, { status: 403 });
        }

        const { roomId } = await req.json();
        await connectMongoDB();

        // 1. อัปเดตสถานะห้องกลับเป็น available
        await Room.findByIdAndUpdate(roomId, { status: "available" });

        // 2. ลบประวัติการจองของห้องนี้ทิ้ง (หรือจะเปลี่ยน status ก็ได้)
        await Booking.deleteMany({ roomId: roomId });

        return NextResponse.json({ message: "คืนสถานะห้องสำเร็จ" }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}