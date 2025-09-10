import axios from 'axios';
import React, { useState } from 'react'

function Medicinedit({ onClose, medicineList }) {
    console.log(medicineList);
    const [name, setName] = useState(medicineList.Medicine_Name || "")
    const [price, setPrice] = useState(medicineList.Medicine_Price || "")
    const [description, setDescription] = useState(medicineList.Medicine_Description || "")
    const [image, setImage] = useState(null)

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            if (image) {
                const formData = new FormData();
                formData.append("Medicine_Name", name);
                formData.append("Medicine_Price", price);
                formData.append("Medicine_Description", description);
                formData.append("image", image)


                const response = await axios.put(`https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/medicine/updateMedicine?MId=${medicineList.MId}`, formData,
                    { headers: { "Content-Type": "multipart/form-data" } }


                );
                alert("Update Successfully")
                onClose()
            } else {
                await axios.put(`https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/medicine/updateMedicine?MId=${medicineList.MId}`,
                    {
                        Medicine_Name: name,
                        Medicine_Price: price,
                        Medicine_Description: description,

                    },
                    { headers: { "Content-Type": "application/json" } }

                ), alert("Update Successfully")
                onClose()

            }


        }
        catch (err) {
            console.log("Error", err);



        }
    }

    return (
        <div className='fixed inset-0 backdrop-blur-sm flex justify-center items-center'>
            <div className='bg-white border-gray-200 border-1 w-[650px] py-[50px] rounded-2xl shadow-2xl  '>
                <div className='flex justify-between px-[50px]'>
                    <h1 className='text-[20px] font-bold text-gray-600 '>Edit Product Details</h1>
                    <button onClick={onClose} className='text-gray-600 font-bold'>X</button>
                </div>
                <form onSubmit={handleUpdate} className='flex flex-col px-[100px]'>
                    <label className='mt-[15px]' >Product Name:</label>
                    <input className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' type="text" onChange={(e) => setName(e.target.value)} value={name}/>
                    <label className='mt-[15px]'>Image:</label>
                    <input className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' type="file" onChange={(e) => setImage(e.target.files[0])} />
                    <label className='mt-[15px]'>Price:</label>
                    <input className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' type="text" onChange={(e) => setPrice(e.target.value)} value={price} />
                    <label className='mt-[10px]'>Description:</label>
                    <textarea className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' type="text" onChange={(e) => setDescription(e.target.value)} value={description} />



                    <div className='flex justify-between text-[15px] items-center '>
                        <button type='submit' className='w-[80px] h-[35px] bg-violet-600 text-white flex justify-center mt-[20px] rounded-[5px]' >Update</button>
                        <button onClick={onClose} className='w-[80px] h-[35px] bg-red-600 text-white flex justify-center mt-[20px] rounded-[5px]' >Close</button>

                    </div>
                </form>
            </div>
        </div>



    )
}

export default Medicinedit



// import React, { useState } from "react";
// import axios from "axios";

// function Medicinedit({ medicine, onClose }) {
//   const [name, setName] = useState(medicine.Medicine_Name || "");
//   const [price, setPrice] = useState(medicine.Medicine_Price || "");
//   const [description, setDescription] = useState(medicine.Medicine_Description || "");
//   const [image, setImage] = useState(null);

//   const handleFile = (e) => {
//     setImage(e.target.files[0]);
//   };

//   const handleUpdate = async (e) => {
//     e.preventDefault();

//     try {
//       // ✅ if image is included, use FormData, otherwise send JSON
//       if (image) {
//         const formData = new FormData();
//         formData.append("Medicine_Name", name);
//         formData.append("Medicine_Price", price);
//         formData.append("Medicine_Description", description);
//         formData.append("Medicine_Image", image);

//         await axios.put(
//           `https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/medicine/updateMedicine?MId=${medicine.MId}`,
//           formData,
//           { headers: { "Content-Type": "multipart/form-data" } }
//         );
//       } else {
//         await axios.put(
//           `https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/medicine/updateMedicine?MId=${medicine.MId}`,
//           {
//             Medicine_Name: name,
//             Medicine_Price: price,
//             Medicine_Description: description,
//           },
//           { headers: { "Content-Type": "application/json" } }
//         );
//       }

//       alert("Medicine updated successfully ✅");
//       onClose();
//     } catch (err) {
//       console.error("Error updating medicine:", err);
//       alert("Update failed ❌");
//     }
//   };

//   return (
//     <div className="fixed inset-0 backdrop-blur-sm flex justify-center items-center">
//       <div className="bg-white border-gray-200 border-1 w-[650px] py-[50px] rounded-2xl shadow-2xl">
//         <div className="flex justify-between px-[50px]">
//           <h1 className="text-[20px] font-bold text-gray-600">Edit Product Details</h1>
//           <button onClick={onClose} className="text-gray-600 font-bold">X</button>
//         </div>

//         <form onSubmit={handleUpdate} className="flex flex-col px-[100px]">
//           <label className="mt-[15px]">Product Name:</label>
//           <input
//             className="w-[450px] h-[35px] bg-gray-200 mt-[5px]"
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />

//           <label className="mt-[15px]">Image:</label>
//           <input
//             className="w-[450px] h-[35px] bg-gray-200 mt-[5px]"
//             type="file"
//             onChange={handleFile}
//           />

//           <label className="mt-[15px]">Price:</label>
//           <input
//             className="w-[450px] h-[35px] bg-gray-200 mt-[5px]"
//             type="text"
//             value={price}
//             onChange={(e) => setPrice(e.target.value)}
//           />

//           <label className="mt-[10px]">Description:</label>
//           <textarea
//             className="w-[450px] h-[35px] bg-gray-200 mt-[5px]"
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//           />

//           <div className="flex justify-between text-[15px] items-center">
//             <button
//               type="submit"
//               className="w-[80px] h-[35px] bg-violet-600 text-white flex justify-center mt-[20px] rounded-[5px]"
//             >
//               Update
//             </button>
//             <button
//               onClick={onClose}
//               className="w-[80px] h-[35px] bg-red-600 text-white flex justify-center mt-[20px] rounded-[5px]"
//             >
//               Close
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Medicinedit;
