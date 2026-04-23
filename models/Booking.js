import mongoose, { Schema } from "mongoose";

const bookingSchema = new Schema({
    userEmail: String,
    userName: String,
    roomId: { type: mongoose.Schema.Types.ObjectId, ref: 'Room' },
    roomName: String,
    status: { type: String, default: "confirmed" }
}, { timestamps: true });

const Booking = mongoose.models.Booking || mongoose.model("Booking", bookingSchema);
export default Booking;