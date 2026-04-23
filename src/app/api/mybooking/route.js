import { NextResponse } from "next/server";
import { connectMongoDB } from "../../../../lib/mongodb";
import Booking from "../../../../models/Booking";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";// ตรวจสอบว่าไฟล์ auth อยู่ที่นี่จริงไหม

export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        await connectMongoDB();
        // ดึงเฉพาะของ User คนที่ Login อยู่
        const myBookings = await Booking.find({ userEmail: session.user.email }).sort({ createdAt: -1 });
        
        return NextResponse.json(myBookings);
    } catch (error) {
        return NextResponse.json({ message: "Error", error: error.message }, { status: 500 });
    }
}