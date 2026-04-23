"use client"
import Navbar from "@/app/components/Navbar";
import Link from "next/link";

export default function Home() {

  return (
    //แสดงแถบเมนูด้านบนของหน้า Admin
      <main >
        
        <Navbar />
        <div className="container mx-auto">
          <h3  className="body">Admin Managements</h3>
          <h3  className="body">Smart Room Booking</h3>
          <hr className="my-5"/>
          <div className="button-group">
            <Link href="/admin/manage-rooms">
          <button className="box1">Manage-Rooms </button>
            </Link>
          </div>
        </div>
      </main>
  );
}