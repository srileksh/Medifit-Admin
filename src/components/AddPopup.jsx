// import axios from 'axios';
// import React, { useState } from 'react'

// function AddPopup({ onClose }) {
//   const [productName, setProductName] = useState();//1.
//   const [price, setPrice] = useState();
//   const [description, setDescription] =useState();
//   const [image, setImage] = useState();
// console.log(productName);

// function handleFileChange(e){
//   setImage(e.target.files[0])
//   console.log(e);
  
// }
// async function onSubmit(){
//   if (productName && price && description && image){
//     try{
//       const formData = new FormData();
//       formData.append("Health_Product_Name", productName);
//             formData.append("Product_Price", Number(price));
//                   formData.append("Product_Description", description);
//                         formData.append("image", image);
//               const responce = await axios.post('https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/product/Newproduct',formData)  
//               onClose       

//     }
//     catch(err){
//       console.log(err);
      
//     }

//   }
//   else{
//     alert("All fields are required")
//   }
// }

//     return (
//         <div className='fixed inset-0 backdrop-blur-sm flex justify-center items-center'>
//             <div className='bg-white border-gray-200 border-1 w-[650px] py-[50px] rounded-2xl shadow-2xl  '>
//                 <div className='flex justify-between px-[50px]'>
//                 <h1 className='text-[20px] font-bold text-gray-600 '>NEW PRODECT</h1>
//                 <button onClick={onClose} className='text-gray-600 font-bold'>X</button>
//                 </div>
//                 <form action="" className='flex flex-col px-[100px]'>
//                     <label className='mt-[15px]'>Product Name:</label>
//                     <input className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' type="text" value={productName} onChange={(e)=>setProductName(e.target.value)}  />
//                     <label className='mt-[15px]'>Image:</label>
//                     <input className='w-[450px] h-[35px] bg-gray-200 mt-[5px]'   type="file" onChange={handleFileChange} />
//                     <label className='mt-[15px]'>Price:</label>
//                     <input className='w-[450px] h-[35px] bg-gray-200 mt-[5px]'   type="text" value={price} onChange={(e)=>setPrice(e.target.value)}/>
//                     <label className='mt-[10px]'>Description:</label>
//                     <textarea className='w-[450px] h-[35px] bg-gray-200 mt-[5px]' value={description} onChange={(e) => setDescription(e.target.value)} />




//                     <button type='submit' onClick={onSubmit} className='w-[100px] h-[30px] bg-violet-600 text-white flex justify-center mt-[20px]' >Submit</button>

//                 </form>
//             </div>
//         </div>
//     )
// }

// export default AddPopup







import axios from 'axios';
import React, { useState } from 'react'

function AddPopup({ onClose }) {
  const [productName, setProductName] = useState(""); // 1. use empty string
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  function handleFileChange(e) {
    setImage(e.target.files[0]);
    console.log(e.target.files[0]);
  }

  async function onSubmit(e) {
    e.preventDefault(); // prevent reload

    if (productName && price && description && image) {
      try {
        const formData = new FormData();
        formData.append("Health_Product_Name", productName);
        formData.append("Product_Price", Number(price));
        formData.append("Product_Description", description);
        formData.append("image", image);

        const response = await axios.post(
          "https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/product/Newproduct",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );

        console.log("Success:", response.data);
        onClose(); // ✅ call the close function

      } catch (err) {
        console.error("Error:", err);
      }
    } else {
      alert("All fields are required");
    }
  }

  return (
    <div className='fixed inset-0 backdrop-blur-sm flex justify-center items-center'>
      <div className='bg-white border-gray-200 border w-[650px] py-[50px] rounded-2xl shadow-2xl'>
        <div className='flex justify-between px-[50px]'>
          <h1 className='text-[20px] font-bold text-gray-600'>NEW PRODUCT</h1>
          <button onClick={onClose} className='text-gray-600 font-bold'>X</button>
        </div>
        <form onSubmit={onSubmit} className='flex flex-col px-[100px]'>
          <label className='mt-[15px]'>Product Name:</label>
          <input
            className='w-[450px] h-[35px] bg-gray-200 mt-[5px] px-2'
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />

          <label className='mt-[15px]'>Image:</label>
          <input
            className='w-[450px] h-[35px] bg-gray-200 mt-[5px]'
            type="file"
            onChange={handleFileChange}
          />

          <label className='mt-[15px]'>Price:</label>
          <input
            className='w-[450px] h-[35px] bg-gray-200 mt-[5px] px-2'
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <label className='mt-[10px]'>Description:</label>
          <textarea
            className='w-[450px] h-[60px] bg-gray-200 mt-[5px] px-2 py-1'
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button
            type='submit'
            className='w-[100px] h-[35px] bg-violet-600 text-white flex justify-center items-center mt-[20px] rounded-lg'
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddPopup;
// import React, { useState } from "react";
// import axios from "axios";

// function AddPopup({ onClose }) {
//   const [productName, setProductName] = useState("");
//   const [price, setPrice] = useState("");
//   const [description, setDescription] = useState("");
//   const [image, setImage] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const formData = new FormData();
//       formData.append("Health_Product_Name", productName);
//             formData.append("Product_Price", Number(price));
//                   formData.append("Product_Description", description);
//                         formData.append("image", image);



//       const response = await axios.post(
//         "https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/product/Newproduct",
//         {
//           Health_Product_Name: productName,
//           Product_Price: Number(price),
//           Product_Description: description,
//           Health_Product_Image: image,
//         },
//         {
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       console.log("✅ Product added:", response.data);
//       onClose(); // close popup after success

//       alert("Product added successfully!");
//     } catch (err) {
//     console.log(err);
//     alert(err.response.data.message)

    
//       // setError(err.response?.data?.message || "Failed to add product");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="fixed inset-0 backdrop-blur-sm flex justify-center items-center">
//       <div className="bg-white border-gray-200 border-1 w-[650px] py-[50px] rounded-2xl shadow-2xl">
//         <div className="flex justify-between px-[50px]">
//           <h1 className="text-[20px] font-bold text-gray-600">NEW PRODUCT</h1>
//           <button onClick={onClose} className="text-gray-600 font-bold">
//             X
//           </button>
//         </div>

//         <form onSubmit={handleSubmit} className="flex flex-col px-[100px]">
//           <label className="mt-[15px]">Product Name:</label>
//           <input
//             className="w-[450px] h-[35px] bg-gray-200 mt-[5px] px-2"
//             type="text"
//             value={productName}
//             onChange={(e) => setProductName(e.target.value)}
//             required
//           />

//           <label className="mt-[15px]">Image Link:</label>
//           <input
//             className="w-[450px] h-[35px] bg-gray-200 mt-[5px] px-2"
//             type="file"
//             onChange={(e) => setImage(e.target.files[0])}
//             required
//           />

//           <label className="mt-[15px]">Price:</label>
//           <input
//             className="w-[450px] h-[35px] bg-gray-200 mt-[5px] px-2"
//             type="number"
//             value={price}
//             onChange={(e) => setPrice(e.target.value)}
//             required
//           />

//           <label className="mt-[10px]">Description:</label>
//           <textarea
//             className="w-[450px] h-[70px] bg-gray-200 mt-[5px] px-2 py-1"
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             required
//           />

//           <button
//             type="submit"
//             className="w-[120px] h-[35px] bg-violet-600 text-white flex justify-center items-center mt-[20px] rounded-md"
//             disabled={loading}
//           >
//             {loading ? "Submitting..." : "Submit"}
//           </button>

//           {error && <p className="text-red-500 mt-3">{error}</p>}
//         </form>
//       </div>
//     </div>
//   );
// }

// export default AddPopup;
