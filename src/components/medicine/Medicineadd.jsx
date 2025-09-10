// import axios from 'axios';
// import React, { useState } from 'react'

// function Medicineadd({ onClose }) {
//     const [mediName, setMedicineName] = useState("");
//     const [mediPrice, setMedicinePrice] = useState("");
//     const [mediDis, setMedicineDis] = useState("");
//     const [mediImage, setMediImage] = useState(null);

//     function handleFile(e) {
//         setMediImage(e.target.files[0]);
//         console.log(e.target.files[0])
//     }
//     async function onSubmit(e) {
//         e.preventDefault();

//         if (mediName && mediPrice && mediDis && mediImage) {
//             try {
//                 const formData = new FormData();
//                 formData.append("Medicine_Name", mediName);
//                 formData.append("Medicine_Price", mediPrice);
//                 formData.append("Medicine_Description", mediDis);
//                 formData.append("image", mediImage);

//                 const response = await axios.post("https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/medicine/newMedicine", formData,
//                     onClose()
//                    );
//             }
//             catch (err) {
//                 console.log("Error:", err);

//             }
//         } else {
//             alert("All fields are required");

//     }
// }

// return (

//     <div className='fixed inset-0 backdrop-blur-sm flex justify-center items-center'>
//         <div className='bg-white border-gray-200 border-1 w-[650px] py-[50px] rounded-2xl shadow-2xl  '>
//             <div className='flex justify-between px-[50px]'>
//                 <h1 className='text-[20px] font-bold text-gray-600 '>NEW MEDICINE</h1>
//                 <button onClick={onClose} className='text-gray-600 font-bold'>X</button>
//             </div>
//             <form onSubmit={onSubmit} className='flex flex-col px-[100px]'>
//                 <label className='mt-[15px]'>Product Name:</label>
//                 <input className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' type='text' value={mediName} onChange={(e)=>setMedicineName(e.target.value)}/>
//                 <label className='mt-[15px]'>Image:</label>
//                 <input className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' type='file' onChange={handleFile} />
//                 <label className='mt-[15px]'>Price:</label>
//                 <input className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' type='number' value={mediPrice} onChange={(e)=>setMedicinePrice(e.target.value)} />
//                 <label className='mt-[10px]'>Description:</label>
//                 <textarea className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' type='text' value={mediDis} onChange={(e)=>setMedicineDis(e.target.value)} />




//                 <button type='submit' className='w-[100px] h-[30px] bg-violet-600 text-white flex justify-center mt-[20px]' >Submit</button>

//             </form>
//         </div>
//     </div>



// )
// }

// export default Medicineadd

import axios from 'axios';
import React, { useState } from 'react'

function Medicineadd({ onClose }) {
    const [medicineName, setMedicineName] = useState("");
    const [medicinePrice, setMedicinePrice] = useState("");
    const [medicineDis, setMedicineDis] = useState("");
    const [medicineImage, setMedicineImage] = useState(null);

    function handleFile(e) {
        console.log(e);

        setMedicineImage(e.target.files[0])
    }
    const handleSubmit =async (e)=>{
    // async function handleSubmit(e) {
        e.preventDefault();
        try {
            const formData = new FormData()
            formData.append("Medicine_Name", medicineName);
            formData.append("Medicine_Price", medicinePrice);
            formData.append("Medicine_Description", medicineDis);
            formData.append("image", medicineImage);

            const response = await axios.post('https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/medicine/newMedicine',formData)
            onClose()





        }
        catch(err) {
            console.log(err.response.data.message);
            alert(err.response.data.message)
            

        }
    }



    return (

        <div className='fixed inset-0 backdrop-blur-sm flex justify-center items-center'>
            <div className='bg-white border-gray-200 border-1 w-[650px] py-[50px] rounded-2xl shadow-2xl  '>
                <div className='flex justify-between px-[50px]'>
                    <h1 className='text-[20px] font-bold text-gray-600 '>NEW MEDICINE</h1>
                    <button onClick={onClose} className='text-gray-600 font-bold'>X</button>
                </div>
                <form onSubmit={handleSubmit} className='flex flex-col px-[100px]'>
                    <label className='mt-[15px]'>Product Name:</label>
                    <input className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' type='text' value={medicineName} onChange={(e) => setMedicineName(e.target.value)} />
                    <label className='mt-[15px]'>Image:</label>
                    <input className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' type='file' onChange={handleFile} />
                    <label className='mt-[15px]'>Price:</label>
                    <input className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' type='number' value={medicinePrice} onChange={(e) => setMedicinePrice(e.target.value)} />
                    <label className='mt-[10px]'>Description:</label>
                    <textarea className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' type='text' value={medicineDis} onChange={(e) => setMedicineDis(e.target.value)} />




                    <button type='submit' className='w-[100px] h-[30px] bg-violet-600 text-white flex justify-center mt-[20px]' >Submit</button>

                </form>
            </div>
        </div>



    )
}

export default Medicineadd