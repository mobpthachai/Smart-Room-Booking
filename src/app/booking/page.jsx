"use client"
import React, { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { useSession } from 'next-auth/react'

function BookingPage() {
    const { data: session } = useSession();
    const [rooms, setRooms] = useState([]);

    // 1. ดึงข้อมูลห้องประชุม
    useEffect(() => {
        const fetchRooms = async () => {
            try {
                const res = await fetch("/api/rooms");
                const data = await res.json();
                setRooms(data);
            } catch (error) {
                console.log("Error fetching rooms: ", error);
            }
        };
        fetchRooms();
    }, []);
    
    // 2. ฟังก์ชันสำหรับการจอง (รับ roomId และ roomName)
    const handleBooking = async (roomId, roomName) => {
        if (!session) {
            alert("กรุณาเข้าสู่ระบบก่อนทำการจองห้องประชุม");
            return;
        }

        // --- เพิ่มส่วนยืนยัน: ถามก่อนจอง ---
        const agree = confirm(`คุณแน่ใจใช่ไหมที่จะจอง "${roomName}"?`);
        if (!agree) return; // ถ้ากดยกเลิก ให้หยุดทำงานทันที

        try {
            // เรียกใช้ API /api/book (ตรวจสอบชื่อโฟลเดอร์ให้ตรงกับที่มีในโปรเจกต์)
            const res = await fetch("/api/booking", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ roomId })
            });

            if (res.ok) {
                alert("จองสำเร็จ!");
                window.location.reload(); // รีโหลดเพื่ออัปเดตสถานะปุ่มเป็นสีแดง
            } else {
                const errorData = await res.json();
                alert("เกิดข้อผิดพลาด: " + errorData.message);
            }
        } catch (error) {
            console.error("Booking error:", error);
            alert("ไม่สามารถเชื่อมต่อกับระบบจองได้");
        }
    };

    return (
        <div className='min-h-screen bg-gray-100'>
            <Navbar session={session} />
            <div className='container mx-auto py-10 px-4'>
                <h1 className='text-3xl font-bold mb-8 text-gray-800 text-center'>เลือกห้องที่ต้องการจอง</h1>
                
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                    {rooms.map((room) => (
                        <div key={room._id} className='bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all'>
                            <div className='p-6'>
                                <h2 className='text-xl font-bold text-blue-600 mb-2'>{room.name}</h2>
                                <p className='text-gray-600 mb-1'>📍 {room.location}</p>
                                <p className='text-gray-600 mb-4'>👥 ความจุ: {room.capacity} ท่าน</p>
                                
                                <div className='flex flex-wrap gap-2 mb-6'>
                                    {room.amenities?.map((item, index) => (
                                        <span key={index} className='bg-gray-100 text-gray-600 text-[10px] px-2 py-1 rounded-md'>
                                            {item}
                                        </span>
                                    ))}
                                </div>

                                <button 
                                    // ส่งทั้ง ID และ Name เข้าไป
                                    onClick={() => handleBooking(room._id, room.name)} 
                                    disabled={room.status !== 'available'}
                                    className={`w-full py-3 rounded-xl font-bold transition-all ${
                                        room.status === 'available' 
                                        ? 'bg-green-500 text-white hover:bg-green-600 shadow-md' 
                                        : 'bg-red-500 text-white cursor-not-allowed opacity-90'
                                    }`}
                                >
                                    {room.status === 'available' ? 'จองห้องนี้' : 'มีการจองแล้ว'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default BookingPage