 import React, { useEffect, useState } from 'react'
import { useContext } from 'react'
 import { Link, useParams } from 'react-router-dom'
import { ProductContext } from '../utils/Context'
import axios from 'axios'
import Loading from './Loading'


 const Details = () => {
  const {id}=useParams();
  const [pro, setpro] = useState(null);
 const getsingleproduct = async () => {
  try {
    const { data } = await axios.get(`https://fakestoreapi.com/products/${id}`);
    setpro(data);
  } catch (error) {
    console.log("Error fetching product:", error);
  }
};

  useEffect(()=>{
    getsingleproduct();
  },[])
   return pro ? (
     <div className="w-[55%] flex h-full justify-between items-center m-auto p-[10%]">
        <img className='h-[90%] w-[40%]'
         src={`${pro.image}`} alt="" 
        />
        <div className='content w-[50%]'>
            <h1 className='text-xl'>
                {pro.title}
            </h1>
            <h3 className='text-zinc-400 my-2'>{pro.category}</h3>
            <h2 className='text-red-300 mb-2'>$ {pro.price}</h2>
            <p className='mb-4 text-sm'>
                {pro.description}
            </p>
            <Link className='py-2 px-5 border border-blue-200 text-blue-300 mr-2'>Edit</Link>
            <Link className='py-2 px-5 border border-red-200 text-red-300'>Delete</Link>
        </div>
      </div>
   ):(
    <Loading/>
   )
 }
 
 export default Details
 