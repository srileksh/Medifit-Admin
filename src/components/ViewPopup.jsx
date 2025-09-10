import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { FaPrescription } from "react-icons/fa";


function ViewPopup({ onClose, productId }) {
  const [data, setData] = useState([])
  console.log(productId);
  const viewData = async () => {
    try {
      const response = await axios.get(`https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/product/product?PId=${productId}`)
      console.log(response);
      setData(response.data.product)
      console.log(data)


    }
    catch (err) {
      console.log(err)

    }
  }
  useEffect(() => {
    viewData()
  }, [])

  return (
    <div className='fixed inset-0 backdrop-blur-sm  flex justify-center items-center'>
      <div className='bg-white relative border-gray-200 border-1 w-[650px]  rounded-2xl shadow-2xl px-[50px] pt-[15px] pb-[50px]  '>
        <button className='absolute right-[50px] top-[15px] cursor-pointer px-2 hover:bg-red-400 rounded hover:text-white' onClick={onClose}>x</button>
        <img className='w-[200px] h-[200px] mx-auto' src={data?.Health_Product_Image} alt="" />
        <div className='text-center'>
          <h1 className='font-bold'>{data.Health_Product_Name}</h1>
          <p>{data.Product_Description}</p>
          {/* <div className='flex items-center justify-center text-[15px]'>        
          <p><FaPrescription/></p>
<p>Prescription Required</p>
</div> */}
          {/* <div className='flex justify-center text-[15px]'>
<p className='text-[15px] font-bold'>MARKETER: </p>


<p>Glaxo SmithKline Pharmaceuticals Ltd</p>
</div> */}
          {/* <div className='flex justify-center text-center text-[15px]'>
<p className='text-[15px] font-bold'>SALT COMPOSITION: </p>
Amoxycillin (500mg) + Clavulanic Acid (125mg)
</div> */}
          {/* <div className='flex justify-center text-[15px]'>
<p className='font-bold'>STORAGE:</p>
<p>Store below 25°C</p>
</div> */}
        </div>
      </div>
    </div>
  )
}

export default ViewPopup