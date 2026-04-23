"use client"
import React from 'react'
import Link from 'next/link'
import { signOut } from 'next-auth/react'
 
function Navbar({ session }) {

  const navItem = "px-4 py-2 rounded-md text-sm font-medium transition hover:bg-gray-700"
  const buttonItem = "px-4 py-2 rounded-md text-sm font-medium transition"

  // เช็คว่าเป็น Admin หรือไม่
  const isAdmin = session?.user?.role === "admin";

  return (
    <nav className='bg-[#1f2937] text-white shadow-md'>
      <div className='container mx-auto px-6 py-4 flex justify-between items-center'>
        
        {/* Logo - ถ้าเป็น Admin ให้กดแล้วไปหน้าจัดการห้อง */}
        <Link 
          href={isAdmin ? "/admin/manage-rooms" : "/"} 
          className='text-xl font-semibold tracking-wide hover:text-green-400 transition'
        >
          {isAdmin ? "🛡️ Admin Panel" : "🏠 Smart Booking"}
        </Link>

        {/* Menu */}
        <ul className='flex items-center gap-2'>
          {!session ? (
            <>
              <li>
                <Link href="/login" className={navItem}>
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/register" className={`${navItem} bg-blue-600 hover:bg-blue-700`}>
                  Sign Up
                </Link>
              </li>
            </>
          ) : (
            <>
              {/* Profile / Admin Dashboard */}
              <li>
                <Link 
                  href={isAdmin ? "/admin/manage-rooms" : "/"}
                  className={`${navItem} ${isAdmin ? 'bg-purple-600 hover:bg-purple-700' : 'bg-gray-600 hover:bg-gray-700'}`}
                >
                  {isAdmin ? "Manage Rooms" : "My Profile"}
                </Link>
              </li>

              {/* แสดงชื่อผู้ใช้ (ตกแต่งเพิ่มเล็กน้อย) */}
              <li className="px-3 text-gray-400 text-sm">
                | {session?.user?.name} ({session?.user?.role})
              </li>

              {/* Logout */}
              <li>
                <button
                  onClick={() => signOut()}
                  className={`${buttonItem} bg-red-500 hover:bg-red-600`}
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>

      </div>
    </nav>
  )
}

export default Navbar