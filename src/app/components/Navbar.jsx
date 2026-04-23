"use client"
import React from 'react'
import Link from 'next/link'
import { signOut } from 'next-auth/react'
 
function Navbar({ session }) {

  const navItem = "px-4 py-2 rounded-md text-sm font-medium transition hover:bg-gray-700"
  const buttonItem = "px-4 py-2 rounded-md text-sm font-medium transition"

  return (
    <nav className='bg-[#1f2937] text-white shadow-md'>
      <div className='container mx-auto px-6 py-4 flex justify-between items-center'>
        
        {/* Logo */}
        <Link href="/" className='text-xl font-semibold tracking-wide'>
          User: {session?.user?.name}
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
              

              {/* Profile */}
              <li>
                <Link 
                  href="/"
                  className={`${navItem} bg-gray-600 hover:bg-gray-700`}
                >
                  Profile
                </Link>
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