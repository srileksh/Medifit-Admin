import axios from 'axios'
import React, { useEffect, useState } from 'react'

function Medicineview({ onClose, medicineId }) {

    const [viewdata, setViewData] = useState({})

    console.log(medicineId);


    const viewMedicine = async () => {
        try {
            const response = await axios.get(`https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/medicine/medicine?MId=${medicineId}`)
            console.log(response.data.medicine);
            setViewData(response.data.medicine);
        
            

        }
        catch (err) {
            console.log(err);

        }
    }
    useEffect(() => {
        viewMedicine();
    }, [])
    return (

        <div className='fixed inset-0 backdrop-blur-sm  flex justify-center items-center'>
            <div className='bg-white relative border-gray-200 border-1 w-[650px]  rounded-2xl shadow-2xl px-[50px] pt-[15px] pb-[50px]  '>
                <button className='absolute right-[50px] top-[15px] cursor-pointer px-2 hover:bg-red-400 rounded hover:text-white' onClick={onClose}>x</button>
                <img className='w-[200px] h-[200px] mx-auto' src={viewdata.Medicine_Image} alt="img" />
                <div className='text-center'>
                    <h1 className='font-bold'>{viewdata.Medicine_Name}</h1>
                    <p>{viewdata.Medicine_Description}</p>
                </div>
            </div>
        </div>



    )
}

export default Medicineview