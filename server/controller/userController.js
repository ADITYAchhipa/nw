import User from "../models/user.js";
import bcrypt from 'bcrypt'; // <-- fixed package name
import jwt from 'jsonwebtoken';
import 'dotenv/config';




// Register user : api/user/register



export const register = async(req,res)=>{
    try{
        console.log(req.body)
        const {name,email,password}=req.body;
        if(!name||!email||!password)
            return res.json({success:false, message:"Missing Details"})

        const existingUser= await User.findOne({email})

        if(existingUser)
            return res.json({success:false, message:"User exists"})

        const hashedPasword = await bcrypt.hash(password,10)

        const user = await User.create({name,email,password:hashedPasword})

        const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'7d'})

        res.cookie('token',token,{
            httpOnly:true,  // prevent js to acccess cookies
            secure :  process.env.NODE_ENV === 'production', // use secure cookie in production
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict', //csrf protection
            maxAge:7*24*60*60*1000, //cookie expiration date
        })
        return res.json({success:true, user:{email:user.email,name : user.name}})
    }catch(error){
        console.log(error.message);
        res.json({success:false,message: error.message})
    }
}


// Login user : api/user/login

export const login = async(req,res)=>{
    try{
        console.log("hii")
        const{email,password}=req.body
        if(!email||!password)
            return res.json({success:false, message:"Missing Details"})
        const user = await User.findOne({email});
        if(!user)
            return res.json({success:false, message:"Invalide email or password"})
        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch&&false)
            return res.json({success:false, message:"Invalide email or password"} )
      const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'7d'})

        res.cookie('token',token,{
            httpOnly:true,  // prevent js to acccess cookies
            secure :  process.env.NODE_ENV === 'production', // use secure cookie in production
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict', //csrf protection
            maxAge:7*24*60*60*1000, //cookie expiration date

    


        })
        return res.json({success:true, user:{email:user.email,name : user.name}})
    }catch(error){
        console.log(error.message);
        res.json({success:false,message: error.message})
    }

} 

// check auth : /api/auth/is-auth

export const isAuth = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    return res.json({ success: true, user });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

//Logout User : /api/user/logout

export const logout = async(req,res)=>{
    try{
        res.clearCookie('token',{
            httpOnly:true,
            secure: process.env.NODE_ENV==='production',
            sameSite: process.env.NODE_ENV==='production'?'none':'strict'

        })

        return res.json({success:true,message:"Logged Out"})
    }
    catch(error){
           console.log(error.message);
        res.json({success:false,message: error.message})

    }
}