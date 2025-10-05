

// Add address : /api/address/add

import Address from "../models/Address.js"

export const addAddress = async (req,res)=>{
    try{
      const userId = req.userId; // ✅ FROM TOKEN
        const { address } = req.body;

        // console.log(req.body)
        await Address.create({...address,userId:userId})
        res.json({success:true , message: "Address added successfully"})
    }catch(error){
        console.log(error.message)
        res.json({success:false,message : error.message})
    }
}



export const getAddress = async (req,res)=>{
    try{
       const userId = req.userId; 
        const addresses= await Address.find({userId})
        // console.log(addresses)
        res.json({success:true , addresses})
    }catch(error){
        console.log(error.message)
        res.json({success:false,message : error.message})
    }
}


