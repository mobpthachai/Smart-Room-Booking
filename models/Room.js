import mongoose, { Schema } from "mongoose";

const roomSchema = new Schema({
    name: String,
    capacity: Number,
    location: String,
    amenities: [String],
    status: { type: String, default: "available" },
    image: String
}, { timestamps: true });

// แก้บรรทัดนี้: ใส่ "rooms" เป็นพารามิเตอร์ตัวที่ 3 เพื่อเจาะจงชื่อคอลเลกชันใน DB
const Room = mongoose.models.Room || mongoose.model("Room", roomSchema, "rooms"); 

export default Room;