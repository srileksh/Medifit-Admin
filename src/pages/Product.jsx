// // import React from 'react'
// // import Nav from '../components/Nav'
// // import SideBar from '../components/SideBar'
// // import { MdOutlineRemoveRedEye } from "react-icons/md";
// // import { FiEdit2 } from "react-icons/fi";
// // import { RiDeleteBin6Line } from "react-icons/ri";
// // import AddPopup from '../components/AddPopup';
// // import { useState } from 'react';
// // import DeletePopup from '../components/DeletePopup';
// // import EditPopup from '../components/EditPopup';
// // import ViewPopup from '../components/ViewPopup';




// // const Product = () => {
// //     const [popup, setPopup] = useState(false)
// //     const [delte, setDelete] = useState(false)
// //     const [edit, setEdit] = useState(false)
// //     const [view, setView] = useState(false)

// //     return (
// //         <div className='w-full pt-[35px] px-[20px]'>
// //             <div className='w-full flex justify-between'>
// //                 <h1 className='font-bold text-[25px]'>Products</h1>
// //                 <button className='  bg-violet-600 text-white py-1.5 px-2 rounded-[8px] hover:bg-blue-500 ease-in-out duration-300 cursor-pointer' onClick={() => setPopup(true)}>+Add Product</button>
// //                 {
// //                     popup && (
// //                         <AddPopup onClose={() => setPopup(false)} />
// //                     )
// //                 }

// //             </div>
// //             <table className="w-full border-collapse mt-[20px]">
// //                 <thead>
// //                     <tr className="bg-gray-200 text-gray-600 font-bold text-[15px]">
// //                         <th className="py-2 px-4 text-left">SL.NO</th>
// //                         <th className="py-2 px-4 text-left">PRODUCT NAME</th>
// //                         <th className="py-2 px-4 text-left">IMAGE</th>
// //                         <th className="py-2 px-4 text-left">PRICE</th>
// //                         <th className="py-2 px-4 text-left">DESCRIPTION</th>
// //                         <th className="py-2 px-4 text-left">ACTION</th>
// //                     </tr>
// //                 </thead>

// //                 <tbody>
// //                                       <tr className="border-b">
// //                         <td className="py-2 px-4">1</td>
// //                         <td className="py-2 px-4">Augmentin 625 Duo Tablet</td>
// //                         <td className="py-2 px-4">
// //                             <img className="w-[40px] h-[40px] object-cover" src="amoxy.png" alt="" />
// //                         </td>
// //                         <td className="py-2 px-4">188rs</td>
// //                         <td className="py-2 px-4">
// //                             Augmentin 625 Duo Tablet is an antibiotic that helps your body fight infections caused by bacteria.
// //                         </td>
// //                         <td className="py-2 px-4">
// //                             <div className="flex gap-3 text-lg text-gray-600">
// //                                 <button className='hover:scale-125 cursor-pointer' onClick={() => setView(true) } ><MdOutlineRemoveRedEye /></button>
// //                                 {
// //                                     view && (
// //                                         <ViewPopup onClose={() => setView(false)}/>
// //                                     )
// //                                 }

// //                                 <button onClick={()=>setEdit(true)}><FiEdit2 /></button>
// //                                 {
// //                                     edit && (
// //                                         <EditPopup onClose={() => setEdit(false)}/>
// //                                     )
// //                                 }
// //                                 <button className='hover:text-red-600 cursor-pointer' onClick={() => setDelete(true)}><RiDeleteBin6Line /></button>
// //                             </div>
// //                         </td>
// //                     </tr>
// //                 </tbody>
// //             </table>

// //             {
// //                 delte && (
// //                     <DeletePopup onClose={() => setDelete(false)} />
// //                 )
// //             }

// //         </div>
// //     )
// // }

// // export default Product





// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { MdOutlineRemoveRedEye } from "react-icons/md";
// import { FiEdit2 } from "react-icons/fi";
// import { RiDeleteBin6Line } from "react-icons/ri";

// import AddPopup from "../components/AddPopup";
// import DeletePopup from "../components/DeletePopup";
// import EditPopup from "../components/EditPopup";
// import ViewPopup from "../components/ViewPopup";

// const Product = () => {
//   const [popup, setPopup] = useState(false);
//   const [delte, setDelete] = useState(false);
//   const [edit, setEdit] = useState(false);
//   const [view, setView] = useState(false);

//   const [products, setProducts] = useState([]);


















//   const fetchProducts = async () => {
//     try {  
//       const response = await axios.get(
//         "https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/product/Products"
//       );
//       console.log("✅ Products:", response.data.products);
//       setProducts(response.data.products);
//     } catch (err) {
//       console.error("❌ Error fetching products:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   return (
//     <div className="w-full pt-[35px] px-[20px]">
//       <div className="w-full flex justify-between">
//         <h1 className="font-bold text-[25px]">Products</h1>
//         <button
//           className="bg-violet-600 text-white py-1.5 px-2 rounded-[8px] hover:bg-blue-500 ease-in-out duration-300 cursor-pointer"
//           onClick={() => setPopup(true)}
//         >
//           +Add Product
//         </button>

//         {popup && <AddPopup onClose={() => { setPopup(false); productList(); }} />}
//       </div>

//       {/* Table */}
//       <table className="w-full border-collapse mt-[20px]">
//         <thead>
//           <tr className="bg-gray-200 text-gray-600 font-bold text-[15px]">
//             <th className="py-2 px-4 text-left">SL.NO</th>
//             <th className="py-2 px-4 text-left">PRODUCT NAME</th>
//             <th className="py-2 px-4 text-left">IMAGE</th>
//             <th className="py-2 px-4 text-left">PRICE</th>
//             <th className="py-2 px-4 text-left">DESCRIPTION</th>
//             <th className="py-2 px-4 text-left">ACTION</th>
//           </tr>
//         </thead>

//         <tbody>


//           {
//             (
//             products.map((product, index) => (
//               <tr key={product._id || index} className="border-b">
//                 <td className="py-2 px-4">{index + 1}</td>
//                 <td className="py-2 px-4">{product.Health_Product_Name}</td>
//                 <td className="py-2 px-4">
//                   <img
//                     className="w-[40px] h-[40px] object-cover"
//                     src={product.Health_Product_Image}
//                     alt={product.Health_Product_Name}
//                   />
//                 </td>
//                 <td className="py-2 px-4">₹{product.Product_Price}</td>
//                 <td className="py-2 px-4">{product.Product_Description}</td>
//                 <td className="py-2 px-4">
//                   <div className="flex gap-3 text-lg text-gray-600">
//                     <button
//                       className="hover:scale-125 cursor-pointer"
//                       onClick={() => setView(true)}
//                     >
//                       <MdOutlineRemoveRedEye />
//                     </button>
//                     {view && <ViewPopup onClose={() => setView(false)} />}

//                     <button onClick={() => setEdit(true)}>
//                       <FiEdit2 />
//                     </button>
//                     {edit && <EditPopup onClose={() => setEdit(false)} />}

//                     <button
//                       className="hover:text-red-600 cursor-pointer"
//                       onClick={() => setDelete(true)}
//                     >
//                       <RiDeleteBin6Line />
//                     </button>
//                     {delte && <DeletePopup onClose={() => setDelete(false)} />}
//                   </div>
//                 </td>
//               </tr>
//             ))
//           )
//           }
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Product;







import React, { useState, useEffect } from "react";
import axios from "axios";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { FiEdit2 } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";

import AddPopup from "../components/AddPopup";
import DeletePopup from "../components/DeletePopup";
import EditPopup from "../components/EditPopup";
import ViewPopup from "../components/ViewPopup";

const Product = () => {
  const [popup, setPopup] = useState(false);
  const [edit, setEdit] = useState(false);
  const [view, setView] = useState(false);

  const [products, setProducts] = useState([]);
  const [delte, setDelete] = useState();
  const [deleteProduct, setDeleteProduct] = useState(null); // store product id & name
  const [loading, setLoading] = useState(true);

  // ✅ Fetch Products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        "https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/product/Products"
      );
      console.log("✅ Products:", response.data.products);
      setProducts(response.data.products || []);
    } catch (err) {
      console.error("❌ Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="w-full pt-[35px] px-[20px]">
      {/* Header */}
      <div className="w-full flex justify-between">
        <h1 className="font-bold text-[25px]">Products</h1>
        <button
          className="bg-violet-600 text-white py-1.5 px-2 rounded-[8px] hover:bg-blue-500 ease-in-out duration-300 cursor-pointer"
          onClick={() => setPopup(true)}
        >
          +Add Product
        </button>
        {popup && (
          <AddPopup
            onClose={() => {
              setPopup(false);
              fetchProducts(); // refresh list after add
            }}
          />
        )}
      </div>

      {/* Table */}
      {loading ? (
        <p className="mt-5 text-gray-500">Loading products...</p>
      ) : (
        <table className="w-full border-collapse mt-[20px]">
          <thead>
            <tr className="bg-gray-200 text-gray-600 font-bold text-[15px]">
              <th className="py-2 px-4 text-left">SL.NO</th>
              <th className="py-2 px-4 text-left">PRODUCT NAME</th>
              <th className="py-2 px-4 text-left">IMAGE</th>
              <th className="py-2 px-4 text-left">PRICE</th>
              <th className="py-2 px-4 text-left">DESCRIPTION</th>
              <th className="py-2 px-4 text-left">ACTION</th>
            </tr>
          </thead>

          <tbody>
            {products.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  className="text-center text-gray-500 py-4 italic"
                >
                  No products found.
                </td>
              </tr>
            ) : (
              products.map((product, index) => (
                <tr key={product._id || index} className="border-b">
                  <td className="py-2 px-4">{index + 1}</td>
                  <td className="py-2 px-4">{product.Health_Product_Name}</td>
                  <td className="py-2 px-4">
                    <img
                      className="w-[40px] h-[40px] object-cover"
                      src={product.Health_Product_Image}
                      alt={product.Health_Product_Name}
                    />
                  </td>
                  <td className="py-2 px-4">₹{product.Product_Price}</td>
                  <td className="py-2 px-4">{product.Product_Description}</td>
                  <td className="py-2 px-4">
                    <div className="flex gap-3 text-lg text-gray-600">
                      {/* View */}
                      <button
                        className="hover:scale-125 cursor-pointer"
                        onClick={() => {
                          setView(true);
                          setView(
                            {
                              id:product.PId
                            }
                          )
                        }}
                      >
                        <MdOutlineRemoveRedEye />
                      </button>


                      {/* Edit */}
                      <button onClick={() => {setEdit(true); setEdit(product)}}>
                        {/* above the 'product' is in the map */}
                        <FiEdit2 />
                      </button>

                      {/* Delete */}
                      <button
                        className="hover:text-red-600 cursor-pointer"
                        onClick={() => {
                          setDelete(true);
                          setDeleteProduct({
                            id: product.PId,
                            name: product.Health_Product_Name,
                          })
                        }
                        }
                      >
                        <RiDeleteBin6Line />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
      {view && <ViewPopup onClose={() => setView(false)}  productId={view.id} />}
      {/* Delete Popup */}
      {delte && (
        <DeletePopup
          productId={deleteProduct.id}
          productName={deleteProduct.name}
        onClose={() => {
          setDelete(false)
          fetchProducts(); // refresh after delete
        }}
        />
      )}
    </div>
  );
};

export default Product;
