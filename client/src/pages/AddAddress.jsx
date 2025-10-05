import React, { use, useEffect } from 'react'
import { assets } from '../assets/assets'
import { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'
// Input Field Component
const InputField=(({type,placeholder,name,handleChange,address})=> (
    <input
    className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-primary transition'
     type={type}
    placeholder={placeholder}
    onChange={handleChange}
    name={name}
    value={address[name]}
    required
    />
))

const AddAddress = () => {
    const {axios,user,navigate}=useAppContext();
    const [address, setAddress] = useState({  
        firstName: '',
        lastName: '',
        email:'',
        street:'',
        city: '',
        state: '',
        zipCode: '',
        country: '',
        phone:'',
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setAddress((prevAddress) => ({
            ...prevAddress,
            [name]: value,
        }));
    }



    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try{
            const {data} =await axios.post("/api/address/add",{address})
            if(data.success){
                toast.success(data.message)
                navigate('/cart')
            }
            else{
                toast.error(data.message)
                console.log(data.message)
            }
            // e.preventDefault();
        }catch(error){
            console.log(error.message)
            toast.error(error.message)

        }
    }

        useEffect(()=>{
            if(!user){
                navigate('/cart')
            }
        },[])
        // Handle form submission logic here
    
  return (
    <div className='mt-16 pd-16'>
        <p className='text-2xl md:text-3xl text-gray-500'>Add Shiping <span
        className='font-semibold text-primary'>Address</span> </p>
        <div className='flex flex-col-reverse md:flex-row justify-between mt-10'>
            <div className='flex-1 max-w-md'>
                <form onSubmit={onSubmitHandler} className='space-y-3 mt-6 text-sm'>
                <div className='grid grid-cols-2 gap-4'>
                    <InputField handleChange={handleChange} address={address} name='firstName' type="text" placeholder='First Name' />
                    <InputField handleChange={handleChange} address={address} name='lastName' type="text" placeholder='Last Name' />
                </div>
                    <InputField handleChange={handleChange} address={address} name='email' type="email" placeholder='email' />
                   
                    <InputField handleChange={handleChange} address={address} name='street' type="text" placeholder='street' />

                    <div className='grid grid-cols-2 gap-4'>
                          <InputField handleChange={handleChange} address={address} name='city' type="text" placeholder='city' />
                    <InputField handleChange={handleChange} address={address} name='state' type="text" placeholder='state' />
                    </div>
                  
                    <div className='grid grid-cols-2 gap-4'>
                          <InputField handleChange={handleChange} address={address} name='ZipCode' type="number" placeholder='ZipCode' />
                    <InputField handleChange={handleChange} address={address} name='country' type="text" placeholder='country' />
                    </div>
                    <InputField handleChange={handleChange} address={address} name='phone' type="text" placeholder='phone' />

                    <button type='submit' className='w-full bg-primary text-white py-2 hover:bg-primary-dull transition'>
                        save Address
                        </button>


                  
                </form>
            </div>
            <img className='md:mr-16 mb-16md:mt-10' src={assets.add_address_iamge} alt="Add Address"/>
            </div>      
    </div>
  )
}

export default AddAddress
