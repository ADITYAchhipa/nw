import React, { useEffect } from 'react'
import { useAppContext } from '../../context/AppContext'
import { useState } from 'react';
import toast from 'react-hot-toast';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

const SellerLogin = () => {
    const{isSeller, setIsSeller , navigate, axios}=useAppContext();
    const[email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const onSubmitHandler = async (event)=>{
        try{
            event.preventDefault();
            const {data} =await axios.post('/api/seller/login',{email,password})
            if(data.success){
                setIsSeller(true);

                navigate("/seller");
            }
            else{
                toast.error(data.message);
            }
        }catch(error){
            console.log(error.message);
            toast.error(error.message);
        }
        
    }
    useEffect(() => {
        if(isSeller){
            navigate("/seller");
        }
    }, [isSeller]);

  return !isSeller&&(
    <form onSubmit={onSubmitHandler} className='min-h-screen flex items-center justify-center text-sm text-gray-600'>

        <div className='flex flex-col gap-5 m-auto  items-start justify-center max-w-md w-80 p-6 border border-gray-300 rounded-lg shadow-xl'>
            <p className='text-2xl font-medium m-auto'>Seller<span className='text-primary'>Login</span></p>
            <div className='w-full'>
                <p>Email</p>
                <input 
                onChange={(e) => setEmail(e.target.value)}value={email}
                type="email" placeholder='Enter your email'
                className='border border-gray-300 rounded px-3 py-2 w-full mt-2 focus:outline-none focus:border-primary transition 'required/>
            </div>
            <div className='w-full'>
                <p>Password</p>
                <input
                 onChange={(e) => setPassword(e.target.value)}value={password}
                  type="password" placeholder='Enter your password'
                className='border border-gray-300 rounded px-3 py-2 w-full mt-2 outline-primary' required/>
            </div>
            <button type='submit' className='w-full bg-primary text-white py-2 rounded hover:bg-primary/90 transition'>Login</button>
            
        </div>
      
    </form>
  )
}

export default SellerLogin
