import React from 'react'
import { IoWarning } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { RiDeleteBin6Line } from "react-icons/ri";
import axios from 'axios';


function Medicinedelete({onClose, medicineId, medicineName}) {
    console.log(medicineId);

    const deleteMedicine = async ()=>{
        try{
const response = await axios.delete(`https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/medicine/deleteMedicine?MId=${medicineId}`)
onClose()
console.log(response);

        }
        catch(err){
            console.log(err);
            

        }
    }
    return (

        <div className='fixed inset-0 backdrop-blur-sm  flex justify-center items-center'>
            <div className='w-[500px] h-[350px] shadow-2xl border-0 bg-white rounded-2xl'>
                <div className='flex justify-between items-center text-[20px] font-bold h-[50px] text-white bg-violet-700 px-[20px] rounded-t-2xl'>
                    <h1>Confirm Deletion</h1>
                    <button onClick={onClose}>X</button>
                </div>
                <div className='text-center '>
                    <p className='text-red-700 text-[60px] flex justify-center mt-[20px]'><IoWarning /></p>
                    <p className='text-gray-600 mt-[15px] text-[18px]'>Are you sure you want to delete this item{medicineName}</p>
                    <p className='text-gray-600 text-[18px]'>This action cannot be undone.</p>
                    <div className='text-center flex flex-col justify-center items-center px-[5px] mt-[20px]'>
                        <div className='flex justify-center items-center  bg-violet-700 px-[5px] rounded-[5px]'>
                            <button onClick={deleteMedicine} className='w-[400px] h-[40px]  text-white'>Delete field</button>
                        </div>
                        <div className='flex justify-center items-center  px-[5px] mt-[15px] border-1 border-gray-400 text-gray-600 rounded-[5px]'>
                            <button onClick={onClose} className='w-[400px] h-[40px]'>Cancel</button>
                        </div>

                    </div>
                </div>
            </div>
        </div>



    )
}

export default Medicinedelete