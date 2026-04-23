"use client"
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Link from "next/link";

export default function HomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    // ถ้าเช็คเสร็จแล้ว (unauthenticated) แล้วพบว่าไม่ได้ล็อกอิน 
    // ให้ดีดไปหน้า Login ทันที ไม่ให้อยู่หน้านี้
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [status, router]);
  // ระหว่างที่รอกำลังโหลด หรือถ้าไม่มี session ไม่ต้องแสดงเนื้อหาปุ่ม
  if (status === "loading" || !session) {
    return <p>Loading...</p>; 
  }

  return (
    <main>
      <Navbar session={session} />
      <div className="container-center">
        <Link href="/booking">
        <div className="box1">Booking Room</div>
        </Link>
        <Link href="/mybooking">
        <div className="box1">My Bookings</div>
        </Link>
      </div>
    </main>
  );
}