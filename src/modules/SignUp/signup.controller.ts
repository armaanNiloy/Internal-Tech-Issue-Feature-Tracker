import type { Request, Response } from "express";
import { SignupService } from "./signup.service";


const createUser = async(req : Request, res : Response)=>{
    try {
        const result = await SignupService.createUserIntoDB(req.body);
        res.status(201).json({
            success : true,
            message : "User registered successfully",
            data : result.rows[0]
        })
    } catch (error: any) {
        res.status(500).json({
            message: error.message,
            error: error,
        })
    }
}

export const signupController = {
    createUser,
}