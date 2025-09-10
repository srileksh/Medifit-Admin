import React from 'react'

function EditPopup({ onClose }) {
    return (
        <div className='fixed inset-0 backdrop-blur-sm flex justify-center items-center'>
            <div className='bg-white border-gray-200 border-1 w-[650px] py-[50px] rounded-2xl shadow-2xl  '>
                <div className='flex justify-between px-[50px]'>
                    <h1 className='text-[20px] font-bold text-gray-600 '>Edit Product Details</h1>
                    <button onClick={onClose} className='text-gray-600 font-bold'>X</button>
                </div>
                <form action="" className='flex flex-col px-[100px]'>
                    <label className='mt-[15px]'>Product Name:</label>
                    <input className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' type="text" />
                    <label className='mt-[15px]'>Image:</label>
                    <input className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' type="file" />
                    <label className='mt-[15px]'>Price:</label>
                    <input className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' type="text" />
                    <label className='mt-[10px]'>Description:</label>
                    <textarea className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' />



                    <div className='flex justify-between text-[15px] items-center '>
                        <button type='submit' onClick={onClose} className='w-[80px] h-[35px] bg-violet-600 text-white flex justify-center mt-[20px] rounded-[5px]' >Update</button>
                        <button type='submit' onClick={onClose} className='w-[80px] h-[35px] bg-red-600 text-white flex justify-center mt-[20px] rounded-[5px]' >Close</button>

                    </div>
                </form>
            </div>
        </div>
    )
}

export default EditPopup