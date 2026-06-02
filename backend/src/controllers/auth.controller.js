import User from "../models/User.js";
import bcrypt from "bcryptjs";
import {generateToken} from "../lib/utils.js";

export const signup = async (req, res) => {
  const {fullName, email, password} = req.body;
  const errors = [];

  if (!fullName) errors.push("Full name is required");
  if (!email) errors.push("Email is required");
  if (!password) errors.push("Password is required");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email && !emailRegex.test(email)) errors.push("Invalid email format");
  if (password && password.length < 6) errors.push("Password must be at least 6 characters");

  if (errors.length > 0) {
    return res.status(400).json({errors});
  }

  try {
    const existingUser = await User.findOne({email});
    if (existingUser) {
      return res.status(400).json({errors: ["Email already exists"]});
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      fullName,
      email,
      password: hashedPassword,
    });

    await newUser.save();
    generateToken(newUser._id, res);

    res.status(201).json({
      _id: newUser._id,
      fullName: newUser.fullName,
      email: newUser.email,
      profilePicture: newUser.profilePicture,
    });
  } catch (error) {
    console.error("error in signup controller:", error);
    res.status(500).json({message: "Internal server error"});
  }
};