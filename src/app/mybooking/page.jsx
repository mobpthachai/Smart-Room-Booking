"use client"
import React, { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { useSession } from 'next-auth/react'

function MyBookingPage() {
    const { data: session } = useSession();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMyBookings = async () => {
            try {
                const res = await fetch("/api/mybooking");
                const data = await res.json();
                setBookings(data);
            } catch (error) {
                console.error("Error fetching bookings:", error);
            } finally {
                setLoading(false);
            }
        };

        if (session) {
            fetchMyBookings();
        }
    }, [session]);

    return (
        <div className='min-h-screen bg-gray-50'>
            <Navbar session={session} />
            <div className='container mx-auto py-10 px-4'>
                <h1 className='text-3xl font-bold mb-8 text-gray-800'>ประวัติการจองของฉัน</h1>

                {loading ? (
                    <p className='text-center text-gray-500'>กำลังโหลดข้อมูล...</p>
                ) : bookings.length > 0 ? (
                    <div className='grid grid-cols-1 gap-4'>
                        {bookings.map((booking) => (
                            <div key={booking._id} className='bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center'>
                                <div>
                                    <h2 className='text-xl font-bold text-blue-600'>{booking.roomName}</h2>
                                    <p className='text-gray-500 text-sm'>
                                        จองเมื่อ: {new Date(booking.createdAt).toLocaleString('th-TH')}
                                    </p>
                                    <span className='inline-block mt-2 px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full'>
                                        {booking.status === 'confirmed' ? 'ยืนยันการจองแล้ว' : booking.status}
                                    </span>
                                </div>
                                <div className='text-right'>
                                    <p className='text-sm text-gray-400'>ID การจอง: {booking._id.substring(0, 8)}...</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className='text-center py-20 bg-white rounded-3xl shadow-inner'>
                        <p className='text-gray-400'>คุณยังไม่มีประวัติการจองในขณะนี้</p>
                    </div>
                )}
            </div>
        </div>
    )
}

// จุดสำคัญ: ต้องมีบรรทัดนี้เสมอ!
export default MyBookingPage;