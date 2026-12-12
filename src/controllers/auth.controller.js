import User from "../models/user.model.js";
import { generateToken, verifyToken } from "../utils/auth.utils.js";

export const registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  const isUserExists = await User.findOne({
    $or: [{ username: username.toLowerCase() }, { email: email.toLowerCase() }],
  });

  if (isUserExists) {
    return res.status(400).json({
      message: "User already registered",
    });
  }
  const newUser = await User.create({
    username: username.toLowerCase(),
    email: email.toLowerCase(),
    password: password,
  });

  const token = generateToken({ id: newUser._id, username: newUser.username });

  res.cookie("token", token, {
    httpOnly: true, // only server can read and write not the client side
    secure: process.env.NODE_ENV === "production", // only shared on https in production
    maxAge: 24 * 60 * 60 * 1000,
    sameSite: "strict", // cokkie will only be set in the single site from which the API is hit not in any other site
  });

  res.status(201).json({
    message: "User registered successfully",
    user: newUser,
  });
};

export const loginUser = async (req, res) => {
  const { username, email, password } = req.body;

  const userExists = await User.findOne({
    $or: [{ username: username }, { email: email }],
  });

  if(!userExists)
  {
  return res.status(404).json({
    message:"User does not exists",
  })
  }

  // now check the password  
  const isPasswordValid = await userExists.comparePassword(password)
  // console.log(isPasswordValid)

  if(!isPasswordValid)
  { 
    return res.status(400).json({
        message:"Invalid Password"
    })
  }

  const token = generateToken({id:userExists._id,username:userExists.username})

  res.cookie("token",token,{
    httpOnly:true,
    secure:process.env.NODE_ENV==="production",
    sameSite:"strict",
    maxAge:24*60*60*1000
  })

  return res.status(200).json({
    message:"User logged in successfully",
  })
};
