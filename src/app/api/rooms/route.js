import { NextResponse } from "next/server";
import { connectMongoDB } from "../../../../lib/mongodb";
import Room from "../../../../models/Room";

export async function GET() {
    try {
        await connectMongoDB();
        const rooms = await Room.find({}); // ดึงข้อมูลทั้งหมด
        return NextResponse.json(rooms);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}