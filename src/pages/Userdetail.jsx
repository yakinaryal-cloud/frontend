import React from 'react'
import axios from "axios"
import { useNavigate } from "react-router";

import { useForm } from 'react-hook-form';
const Userdetail = () => {
    const{
register,
handleSubmit,
formState:{errors} }=useForm();


const navigate = useNavigate()



const userRegister =async(data)=>{
  try {

    const res = await axios.post("http://localhost:3000/create",data)
    alert(res.data.message || 'user register sucessfullly ')
    navigate('/about')

  } catch (error) {
    console.log(error);
    alert( " failed to register" || res.data.message )
    
    
  }
}

  return (
    <div className='flex justify-center items-center min-h-screen bg-gray-10'>
      <form action="" onSubmit={handleSubmit(userRegister)} >
        <div>
        <input type="text" {...register("firstname",{required:true})} className='border h-10 w-50' />
        {errors.firstname && <p className='text-red-500 font-bold text-9xl'>please enter your first name</p>}
</div>
<div>
         <input type="text" {...register("lastname",{required:true})} className='border h-10 w-50' />
        {errors.lastname && <p className='text-red-500 font-bold text-9xl'>please enter your flast name</p>}
</div>
<div>
         <input type="text" {...register("email",{required:true})} className='border h-10 w-50' />
        {errors.firstname && <p className='text-red-500 font-bold text-9xl'>please enter your email</p>}
</div>
<div>
         <input type="text" {...register("contact",{required:true})} className='border h-10 w-50' />
        {errors.contact && <p className='text-red-500 font-bold text-9xl'>please enter your contact number</p>}

        <div>
         <input type="text" {...register("password",{required:true})} className='border h-10 w-50' />
        {errors.password && <p className='text-red-500 font-bold text-9xl'>please enter your password</p>}
</div>
            
        <input type="submit" className='h-10 w-50 border-2 rounded-2xl bg-amber-400 text-white'/>
</div>
      </form>
    </div>
  )
}

export default Userdetail
