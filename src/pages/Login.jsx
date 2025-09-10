// import React from 'react'

// function Login() {
//   return (
//     <div className='flex flex-col justify-center items-center bg-gradient-to-bl from-blue-950 to-blue-900 w-screen h-screen'>
//         <h2 className='text-[20px]  text-center font-bold text-white'>Admin Login</h2>
//         <form className='w-[700px] h-[450px] bg-white flex flex-col  gap-[10px] pt-[50px] pl-[75px]  pr-[75px] mt-[20px]'>
//           <p className='text-gray-500 mb-[30px]'>Please fill in your unique admin login details below</p>
//             <label className='text-gray-500'>Username</label>
//             <input className='border-1 w-[550px] h-[35px] border-hidden bg-gray-200' type="text"  placeholder='Enter your Username' />
//             <label className='text-gray-500 mt-[20px]'>Password</label>
//             <input className='border-1 w-[550px] h-[35px] border-hidden bg-gray-200' type="password"  placeholder='Enter your Password' />
//             <button className='text-gray-500 mt-[15px] text-right'>forgot password?</button>
//             <button className='w-[550px] h-[35px] border-1 border-hidden  mt-[15px] bg-blue-900 text-white'>Sign In</button>

//         </form>
//     </div>
//   )
// }

// export default Login


import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axiosInstance.post(
        "/admin/AdminLogin",
        {
          User_Name: username,
          Password: password,
        },

      );

      console.log("✅ Login success:", response.data);

      // Example: save token in localStorage (if API returns token)

      alert("Login successful!");
      navigate('/Product')
    } catch (err) {
      console.error("❌ Login failed:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center bg-gradient-to-bl from-blue-950 to-blue-900 w-screen h-screen">
      <h2 className="text-[20px] text-center font-bold text-white">Admin Login</h2>
      <form
        onSubmit={handleSubmit}
        className="w-[700px] h-[450px] bg-white flex flex-col gap-[10px] pt-[50px] pl-[75px] pr-[75px] mt-[20px]"
      >
        <p className="text-gray-500 mb-[30px]">
          Please fill in your unique admin login details below
        </p>

        <label className="text-gray-500">Username</label>
        <input
          className="border-1 w-[550px] h-[35px] border-hidden bg-gray-200 px-2"
          type="text"
          placeholder="Enter your Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label className="text-gray-500 mt-[20px]">Password</label>
        <input
          className="border-1 w-[550px] h-[35px] border-hidden bg-gray-200 px-2"
          type="password"
          placeholder="Enter your Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="button" className="text-gray-500 mt-[15px] text-right">
          forgot password?
        </button>

        <button
          type="submit"
          className="w-[550px] h-[35px] border-1 border-hidden mt-[15px] bg-blue-900 text-white"
          disabled={loading}
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>

        {error && <p className="text-red-500 mt-3">{error}</p>}
      </form>
    </div>
  );
}

export default Login;
