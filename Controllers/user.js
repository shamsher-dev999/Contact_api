
import bcrypt from 'bcryptjs'
import { User } from '../Models/user.js';
import jwt from 'jsonwebtoken';

export const register  =async(req,res)=>{
    const {name, email, password} = req.body;
    
    if(name == '' || email == '' || password == '')
    return res.json({message:"All fields are required", success:false})
    let user =await User.findOne({email});
    if(user)
    return res.json({message:"user already exist..", success: false});

    const hashPassword = await bcrypt.hash(password, 10);
    
    user = await User.create({name, email, password: hashPassword})
    res.json({message:"submit data successfully", data:req.body})
}
export const login = async(req,res)=>{
    const {email, password} = req.body;
    
    if( email == '' || password == '')
    return res.json({message:"All fields are required", success:false});

    let user = await User.findOne({email});
    if(!user) return res.json({message:"user not exist..", success: false});
    
    let vaildPass = await bcrypt.compare(password, user.password);
    if(!vaildPass) return res.json({message:'Invaild password', success:false});

    const token = jwt.sign({userId:user._id},process.env.JWT,{
        expiresIn:"1d"
    })

    res.json({message:`welcome ${user.name}`,token, success: true})
}