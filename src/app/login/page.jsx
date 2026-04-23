"use client"
import React, { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Link from 'next/link'
import { signIn, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const router = useRouter();
    const { data: session, status } = useSession(); // ✅ เพิ่ม status

    useEffect(() => {
      if (status === "loading") return; // ⛔ รอ session โหลดก่อน

      if (session) {
        if (session.user.role === "admin") {
          router.replace("/admin/manage-rooms");
        } else {
          router.replace("/");
        }
      }
    }, [session, status, router]);

    const handlesubmit = async (e) =>{
        e.preventDefault();

        try {
            const res = await signIn("credentials",{
                email,
                password,
                redirect:false
            })

            if(res.error){
                setError("Invalid credentials")
                return;
            }

            // ❗ ไม่ต้อง router.push แล้ว
        }catch(error){
            console.log(error)
        }
    }

  return (
    <div>
      <Navbar />
      <div className='container mx-auto py-5'>
        <form onSubmit={handlesubmit}>

          {error && (
            <div className='bg-red-500 w-fit text-sm text-white py-1 px-3 rounded-md mt-2'>
              {error}
            </div>
          )}

          <hr className='my-3'/>

          <input 
            onChange={(e) => setEmail(e.target.value)} 
            className='block bg-gray-500 p-2 my-2 rounded-md' 
            type="email" 
            placeholder='Enter your Email' 
          />

          <input 
            onChange={(e) => setPassword(e.target.value)} 
            className='block bg-gray-500 p-2 my-2 rounded-md' 
            type="password" 
            placeholder='Enter your Password' 
          />

          <button 
            type="submit" 
            className='cursor-pointer bg-green-500 p-2 rounded-md text-white'
          >
            Sign In
          </button>

        </form>

        <hr className='my-3'/>

        <p>
          Don't have an account?{" "}
          <Link className='text-blue-500 hover:underline' href='/register'>
            Register
          </Link>
        </p>
      </div>
    </div>
  )
}

export default LoginPage