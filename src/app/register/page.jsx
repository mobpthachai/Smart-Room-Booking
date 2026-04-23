"use client"
import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

function RegisterPage() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState("");

    const { data: session } = useSession();
    const router = useRouter();
    useEffect(() => {
    if (session) {
        router.replace("/"); 
    }
}, [session, router]);

    console.log(name, email, password, confirmPassword, phone)

    const handlesubmit = async (e) =>{
  e.preventDefault();

  if (password !== confirmPassword){
    setError("Password do not match!");
    return;
  }

  if(!name || !email || !phone){
    setError("Please complete all inputs!");
    return;
  }

  try {
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email, phone, password })
    });

    const data = await res.json();
    console.log(data);

  } catch (error) {
    console.log(error);
  }
}

  return (
    <div>
      <Navbar />
      <div className='container mx-auto py-5'>
        <hr className='my-3'/>
        
        <form onSubmit={handlesubmit}>

          {error && (
            <div className='bg-red-500 w-fit text-sm text-white py-1 px-3 rounded-md mt-2'>
              {error}
            </div>
          )}
          {success && (
            <div className='bg-green-500 w-fit text-sm text-white py-1 px-3 rounded-md mt-2'>
              {error}
            </div>
          )}

          <input onChange={(e) => setName(e.target.value)} className='block bg-gray-500 p-2 my-2 rounded-md' type="text" placeholder='Enter your Name' />
          <input onChange={(e) => setEmail(e.target.value)} className='block bg-gray-500 p-2 my-2 rounded-md' type="email" placeholder='Enter your Email' />
          <input onChange={(e) => setPhone(e.target.value)} className='block bg-gray-500 p-2 my-2 rounded-md' type="text" placeholder='Enter your Phone' />
          <input onChange={(e) => setPassword(e.target.value)} className='block bg-gray-500 p-2 my-2 rounded-md' type="password" placeholder='Enter your Password' />
          <input onChange={(e) => setConfirmPassword(e.target.value)} className='block bg-gray-500 p-2 my-2 rounded-md' type="password" placeholder='Confirm your Password' />
          
          <button type="submit" className='bg-green-500 p-2 rounded-md text-white'>Sign Up</button>
        </form>

        <p>
          Already have an account go to{" "}
          <Link className='text-blue-500 hover:underline' href='/login'>
            Login
          </Link>{" "}
          Page
        </p>

      </div>
    </div>
  )
}

export default RegisterPage