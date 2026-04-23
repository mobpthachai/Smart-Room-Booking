"use client"
import React, { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar'
import { useSession } from 'next-auth/react'

function ManageRooms() {
    const { data: session } = useSession();
    const [rooms, setRooms] = useState([]);

    const fetchRooms = async () => {
        const res = await fetch("/api/rooms");
        const data = await res.json();
        setRooms(data);
    };

    useEffect(() => { fetchRooms(); }, []);

    const handleCancelBooking = async (roomId, roomName) => {
        if (!confirm(`ยืนยันการยกเลิกจองห้อง "${roomName}" ใช่หรือไม่?`)) return;

        const res = await fetch("/api/admin/rooms", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ roomId })
        });

        if (res.ok) {
            alert("ยกเลิกการจองสำเร็จ ห้องกลับมาว่างแล้ว");
            fetchRooms(); // รีโหลดข้อมูลในหน้า
        } else {
            alert("เกิดข้อผิดพลาด");
        }
    }

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar session={session} />
            <div className="container mx-auto py-10 px-4">
                <h1 className="text-3xl font-bold mb-6">ระบบจัดการห้องประชุม (Admin)</h1>
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-800 text-white">
                            <tr>
                                <th className="p-4">ชื่อห้อง</th>
                                <th className="p-4">สถานะ</th>
                                <th className="p-4">การจัดการ</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rooms.map((room) => (
                                <tr key={room._id} className="border-b hover:bg-gray-50">
                                    <td className="p-4 font-semibold">{room.name}</td>
                                    <td className="p-4">
                                        <span className={`px-3 py-1 rounded-full text-xs ${
                                            room.status === 'available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                        }`}>
                                            {room.status === 'available' ? 'ว่าง' : 'ไม่ว่าง'}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        {room.status === 'busy' && (
                                            <button 
                                                onClick={() => handleCancelBooking(room._id, room.name)}
                                                className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm transition-all"
                                            >
                                                ล้างการจอง (คืนห้อง)
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default ManageRooms;