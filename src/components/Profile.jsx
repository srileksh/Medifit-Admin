import React from 'react'
import { MdPhotoCamera } from "react-icons/md";
import { IoPersonAddOutline } from "react-icons/io5";



function Profile({onClose}) {
  return (
    <div className='bg-white w-[400px] h-[425px] border-2 border-gray-300 rounded-xl shadow-2xl flex flex-col  items-center py-[20px]'>
        <div className='w-[60px] h-[60px] rounded-[100%] bg-gray-500 text-white font-bold text-4xl flex justify-center items-center relative'>S
            <div className='bg-white size-[25px] rounded-full absolute bottom-0 right-0 text-[20px] flex justify-center items-center text-gray-500 '><MdPhotoCamera /></div>
        </div>
        <p className='font-bold text-gray-700'>Sreelakshmi J</p>
        <p className='text-gray-700 font-semibold'>Sreelakshmij45@gmail.com</p>
        <div className='border-1 border-gray-400 rounded-2xl px-[15px] py-[5px] mt-[20px]'>
            <p className='text-gray-700 font-bold'>Manage your Google Account</p>
        </div>
          <div className='mt-[20px] flex justify-center items-center gap-[10px] border-t-1 border-b-1 border-gray-400 py-[20px] w-full'>
            <p className=''><IoPersonAddOutline /></p>
            <p className='text-gray-700 font-bold'>Add another account</p>
          </div>
            <div className='border-b-1 border-gray-400 py-[20px] w-full flex justify-center'>
                <button onClick={onClose} className='border-1 px-[20px] py-[8px] rounded-[5px] border-gray-400 text-gray-700 font-bold'>Sign out</button>
            </div>
            <p className='text-center font-semibold mt-[15px] text-gray-700'>Privacy Policy . Terms of Service</p>
        
    </div>
  )
}

export default Profile