import User from "../models/User.js";
import bcrypt from "bcryptjs";
import {generateToken} from "../lib/utils.js";
import mongoose from 'mongoose';

export const signup = async (req, res) => {
  const {fullName, email, password} = req.body;

  try{
    if(!fullName || !email || !password){
        return res.status(400).json({message: "All fields are required"})
    }
    if (password.length < 6) {
        return res.status(400).json({message: "Password must be at least 6 charactrs"})
        
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({message: "Invalid email format"})
    }

    const user = await User.findOne({email}) 
    if (user){
        return res.status(400).json({message: "email already exist"})
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
        fullName,
        email,
        password: hashedPassword,
    })

    if(newUser){
        generateToken(newUser._id, res);
        await newUser.save()

        console.log('Saved user id:', newUser._id);
        console.log('Mongoose readyState:', mongoose.connection.readyState);
        console.log('DB name:', mongoose.connection.db?.databaseName);

        res.status(201).json({
            _id: newUser._id,
            fullName: newUser.fullName,
            email: newUser.email,
            profilePicture: newUser.profilePicture,
        })
    }else{
        res.status(400).json({message: "Invalid user data"})

    }

    
  }catch(error){
    console.log("error in signup controller:", error)
    res.status(500).json({message: "Internal server error"})
  }
}