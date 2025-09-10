import React, { useState } from 'react'
import { CiSearch } from "react-icons/ci";
import { IoMdNotifications } from "react-icons/io";
import { IoSettings } from "react-icons/io5";
import { MdAccountCircle } from "react-icons/md";
import Profile from './Profile';





function Nav() {
  const [profile, setProfile] = useState(false)
  return (
    <div>
    <div className='border-b-1 border-gray-300'>
        <nav className='flex justify-between pt-[20px] px-[30px] mb-[20px] '>
            <h1 className='font-bold text-gray-500 text-[20px]'>MediCare</h1>
            <form className='flex gap-[10px]'>
                <input  className='w-[500px] h-[35px] border-1 rounded-[5px] pl-2.5 outline-0 border-gray-400' type="text" 
                placeholder="search"/>
                <button className='w-[100px] h-[35px] bg-blue-500 text-white rounded-[8px]'>+Create</button>
            </form>
            <ul className='flex justify-between gap-[10px] '>
                <li><IoMdNotifications className='w-[25px] h-[25px] text-gray-500'/></li>
                <li><IoSettings className='w-[25px] h-[25px] text-gray-500' /></li>
                <li onClick={() =>setProfile(true)}><MdAccountCircle className='w-[25px] h-[25px] text-gray-500 relative' /></li>
                {
                  profile &&(
                    <div className='absolute right-0 top-14'> <Profile onClose={() => { setProfile(false); }}/>
                    </div>

                  )
                }
            </ul>
        </nav>
        </div>
    </div>
  )
}

export default Nav