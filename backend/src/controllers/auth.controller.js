import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) =>{
    try {
        if (!req.body) {
            return res.status(400).json({
                success: false,
                message: "Request body is missing. Please send data in JSON format."
            });
        }
        
        const {name, email, password, role} = req.body;
        if(!name || !email || !password || !role){
            return res.status(400).json({
                message: "All fields are required",
                success: false
            });
        }

        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({
                success: false,
                message: "User Already Exist!!"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        })

        return res.status(201).json({
            success: true,
            message: "User Register Successfully",
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const loginUser = async (req, res)=>{
    try {
         if (!req.body) {
            return res.status(400).json({
                success: false,
                message: "Request body is missing. Please send data in JSON format."
            });
        }
        
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(400).json({
                success: false,
                message : "All fields are required."
            })
        }

        const existingUser = await User.findOne({email});
        if(!existingUser){
            return res.status(404).json({
                success: false,
                message: "User Not Found"
            })
        }

        const PasswordMatch = await bcrypt.compare(password, existingUser.password);
         if(!PasswordMatch){
            return res.status(400).json({
                success: false,
                message: "Invalid Password"
            })
        }

        const token = jwt.sign({
            userId: existingUser._id
        }, process.env.JWT_SECRET, {
            expiresIn: "1d" 
        })

        return res.status(200).json({
            success: true,
            message : "Login Successfull",
            token
        })


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const logoutUser = (req,res) => {
    try{
        res.clearCookie("token");

        return res.status(200).json({
            success: true,
            message: "User Logged Out Successfully"
        })
    }catch(error){
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}