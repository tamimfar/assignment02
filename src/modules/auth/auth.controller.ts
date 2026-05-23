import type { Request, Response } from "express";
import authService from "./auth.service";
import ResponseAll from "../../utility/respons";

const createUser = async (req: Request, res: Response) => {
    try {
        const result = await authService.insertUsers(req.body);
        delete result.rows[0].password
        if (!result.rows[0]) {
            return ResponseAll(res, {
                status: 400,
                success: false,
                message: "User registration failed",
                error: result.rows[0].error
            })
        }

        ResponseAll(res, {
            status: 200,
            success: true,
            message: "User registered successfully",
            data: result.rows[0]
        })

    } catch (error: any) {

        ResponseAll(res, {
            status: 500,
            success: false,
            message: "server error",
            error: error.message
        })

    }

}



const loginUser = async (req: Request, res: Response) => {
    try {
        const result = await authService.loginUser(req.body);
        delete result.user.password
        const { user, token } = result
        if (result.user.error) {
            return ResponseAll(res, {
                "status": 400,
                "success": false,
                "message": "Login failed",
                "error": result.user.error
            })
        }

        ResponseAll(res, {
            "status": 200,
            "success": true,
            "message": "Login successful",

            "data": {
                "token": token,
                "user": user
            },
        })

    } catch (error: any) {
        ResponseAll(res, {
            "status": 500,
            "success": false,
            "message": "Login failed",
            "error": error.message
        })


    }


}






export const authController = {
    createUser,
    loginUser

}
