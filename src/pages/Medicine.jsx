// import React, { useEffect, useState } from 'react'
// import { FiEdit2 } from 'react-icons/fi';
// import { MdOutlineRemoveRedEye } from "react-icons/md";
// import { RiDeleteBin6Line } from "react-icons/ri";
// import Medicineadd from '../components/medicine/Medicineadd';
// import axios from 'axios';



// function Medicine() {
//     const [medicine, setMedicine] = useState(false);
//     const [data, setData] = useState([])

//     const fetchMedicine = async () => {
//         try {
//             const response = await axios.get("https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/medicine/medicines");
//             console.log(response.data.medicine);
//             setData(response.data.medicine)


//         }
//         catch {

//         }
//     };
//     useEffect(() => {
//         fetchMedicine();
//     }, []);

//     return (
//         <div className='w-full pt-[35px] px-[20px]'>
//             <div className="w-full flex justify-between">
//                 <h1 className="font-bold text-[25px]">Medicine</h1>
//                 <button
//                     className="bg-violet-600 text-white py-1.5 px-2 rounded-[8px] hover:bg-blue-500 ease-in-out duration-300 cursor-pointer" onClick={() => setMedicine(true)}>
//                     +Add Medicine
//                 </button>
//                 {medicine && (
//                     <Medicineadd
//                         onClose={() => {
//                             fetchMedicine();
//                             setMedicine(false);
//                         }} />
//                 )}
//             </div>


//             <table className="w-full border-collapse mt-[20px]">
//                 <thead>
//                     <tr className="bg-gray-200 text-gray-600 font-bold text-[15px]">
//                         <th className="py-2 px-4 text-left">SL.NO</th>
//                         <th className="py-2 px-4 text-left">PRODUCT NAME</th>
//                         <th className="py-2 px-4 text-left">IMAGE</th>
//                         <th className="py-2 px-4 text-left">PRICE</th>
//                         <th className="py-2 px-4 text-left">DESCRIPTION</th>
//                         <th className="py-2 px-4 text-left">ACTION</th>
//                     </tr>
//                 </thead>
//                 <tbody>

//                     {
//                         data.map((medicine, index) => (


//                             <tr key={index} className="border-b text-black"  >
//                                 <td className="py-2 px-4 ">{index + 1}</td>
//                                 <td className="py-2 px-4">{medicine.Medicine_Name}</td>
//                                 <td className="py-2 px-4">
//                                     <img
//                                         className="w-[40px] h-[40px] object-cover"
//                                         src={medicine.Medicine_Image}
//                                         alt=''
//                                     />
//                                 </td>
//                                 <td className="py-2 px-4">{medicine.Medicine_Price}</td>
//                                 <td className="py-2 px-4">{medicine.Medicine_Description}</td>
//                                 <td className="py-2 px-4">
//                                     <div className="flex gap-3 text-lg text-gray-600">
//                                         {/* View */}
//                                         <button
//                                             className="hover:scale-125 cursor-pointer">

//                                             <MdOutlineRemoveRedEye />
//                                         </button>


//                                         {/* Edit */}
//                                         <button>
//                                             <FiEdit2 />
//                                         </button>

//                                         {/* Delete */}
//                                         <button>
//                                             <RiDeleteBin6Line />
//                                         </button>
//                                     </div>
//                                 </td>
//                             </tr>
//                         ))
//                     }



//                 </tbody>
//             </table>
//         </div>
//     )
// }

// export default Medicine










import React, { useEffect, useState } from 'react'
import { FiEdit2 } from 'react-icons/fi';
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import Medicineadd from '../components/medicine/Medicineadd';
import axios from 'axios';
import Medicineview from '../components/medicine/Medicineview';
import Medicinedelete from '../components/medicine/Medicinedelete';
import Medicinedit from '../components/medicine/Medicinedit';



function Medicine() {

    const [medicineData, setMedicineData] = useState([])
    const [addMedicine, setAddMedicine] = useState(false)
    const [viewMedicine, setViewMedicine] = useState(false)
    const [deleteMedicine, setDeleteMedicine] = useState(false)
    const [editMedicine, setEditMedicine] = useState(false)

    const fetchMedicine = async () => {
        try {
            const response = await axios.get('https://wcfmvw9r-3000.inc1.devtunnels.ms/api/v1/medicine/medicines')
            console.log(response.data.medicine);
            setMedicineData(response.data.medicine);

        }
        catch (error) {
            console.log(error);

        }
    }
    useEffect(() => {
        fetchMedicine()
    }, [])

    return (
        <div className='w-full pt-[35px] px-[20px]'>
            <div className="w-full flex justify-between">
                <h1 className="font-bold text-[25px]">Medicine</h1>
                <button
                    className="bg-violet-600 text-white py-1.5 px-2 rounded-[8px] hover:bg-blue-500 ease-in-out duration-300 cursor-pointer" onClick={() => setAddMedicine(true)} >
                    +Add Medicine
                </button>
                {addMedicine && (<Medicineadd onClose={() => { setAddMedicine(false); fetchMedicine() }} />)}

            </div>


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
                    {medicineData.map((medicine, index) => (
                        <tr key={index} className="border-b text-black"  >
                            <td className="py-2 px-4 ">{index + 1}</td>
                            <td className="py-2 px-4">{medicine.Medicine_Name}</td>
                            <td className="py-2 px-4">
                                <img
                                    className="w-[40px] h-[40px] object-cover"
                                    src={medicine.Medicine_Image}
                                    alt=''
                                />
                            </td>
                            <td className="py-2 px-4">{medicine.Medicine_Price}</td>
                            <td className="py-2 px-4">{medicine.Medicine_Description}</td>
                            <td className="py-2 px-4">
                                <div className="flex gap-3 text-lg text-gray-600">
                                    {/* View */}
                                    <button
                                        className="hover:scale-125 cursor-pointer" onClick={() => {
                                            setViewMedicine(true)
                                            setViewMedicine({
                                                id: medicine.MId
                                            })
                                        }}>

                                        <MdOutlineRemoveRedEye />
                                    </button>
                                    {viewMedicine && (<Medicineview onClose={() => setViewMedicine(false)} medicineId={viewMedicine.id} />)}


                                    {/* Edit */}
                                    <button onClick={() => { setEditMedicine(true); setEditMedicine(medicine) }}>
                                        <FiEdit2 />
                                    </button>
                                    {editMedicine && (<Medicinedit medicineList={editMedicine} onClose={() => { setEditMedicine(false); fetchMedicine() }} />)}


                                    {/* Delete */}
                                    <button onClick={() => {
                                        setDeleteMedicine(true);
                                        setDeleteMedicine({
                                            id: medicine.MId,
                                            name: medicine.Medicine_Name,
                                        })
                                    }}>
                                        <RiDeleteBin6Line />
                                    </button>
                                    {deleteMedicine && (
                                        <Medicinedelete
                                            medicineId={deleteMedicine.id}
                                            medicineName={deleteMedicine.name}
                                            onClose={() => {
                                                setDeleteMedicine(false)
                                                fetchMedicine();
                                            }}
                                        />
                                    )}
                                </div>
                            </td>
                        </tr>

                    ))}


                </tbody>
            </table>
        </div>
    )
}

export default Medicine










