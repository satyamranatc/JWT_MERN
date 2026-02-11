import userModel from "../models/user.model.js";
import bcrypt from "bcrypt";  
import jwt from "jsonwebtoken";
import "dotenv/config";

let SECRET_KEY = process.env.SECRET_KEY;

export async function register(req,res){
    try {
        let {fullName,username,password} = req.body;
        password = await bcrypt.hash(password,10);
        const user = await userModel.create({fullName,username,password});
         res.json({
            message:"Registration successful",
            token:jwt.sign({id:user._id},SECRET_KEY,{expiresIn:"1d"})
        });

    } catch (error) {
        res.json({error});
    }
}

export async function login(req,res)
{
    try{
        let {username,password} = req.body;
        const user = await userModel.findOne({username});
        if(!user)
        {
            return res.json({error:"User not found"});
        }
        let isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch)
        {
            return res.json({error:"Invalid credentials"});
        }
        res.json({
            message:"Login successful",
            token:jwt.sign({id:user._id},SECRET_KEY)
        });
    }
    catch(error){
        res.json({error});
    }
}
