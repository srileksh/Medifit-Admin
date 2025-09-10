import React from 'react'
import { MdDashboard } from "react-icons/md";
import { LiaProductHunt } from "react-icons/lia";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { CiDeliveryTruck } from "react-icons/ci";
import { LuUsers } from "react-icons/lu";
import { PiImageSquare } from "react-icons/pi";
import { GiMedicines } from "react-icons/gi";
import { Link } from 'react-router-dom';




function SideBar() {
  return (
    <div>
        <ul className='flex flex-col gap-[40px] text-[18px] font-semibold  w-[200px] h-screen px-[20px] border-r-1 border-gray-300 text-gray-600'>
            <li className='flex items-center mt-[40px] gap-[10px]'><MdDashboard />Dashboard</li>
            <Link to ='/product'><li className='flex items-center gap-[10px]'><LiaProductHunt className='gap-[10px]' />Products</li></Link>
            <Link to ='/medicine'><li className='flex items-center gap-[10px]'><GiMedicines className='gap-[10px]' />Medicine</li></Link>
            <li className='flex items-center gap-[10px]'><MdOutlineProductionQuantityLimits />Orders</li>
            <li className='flex items-center gap-[10px]'><CiDeliveryTruck />Delivery</li>
            <li className='flex items-center gap-[10px]'><LuUsers />Users</li>
            <li className='flex items-center gap-[10px]'><PiImageSquare />Images</li>

        </ul>

    </div>
  )
}

export default SideBar