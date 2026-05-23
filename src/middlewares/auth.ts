
import type { NextFunction, Request, Response } from "express";
import config from "../config";
import jwt from 'jsonwebtoken';
import { pool } from "../db";
import type { userRole } from "../types";

const auth = (...roles: userRole[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {

        try {
            const token = req.headers.authorization;
            if (!token) {
                return res.status(401).json({ message: "Unauthorized from middleware" });
            }
            const decoded = jwt.verify(token, config.token_secret as string) as jwt.JwtPayload;
            if (!decoded) {
                return res.status(401).json({ message: "Unauthorized from middleware" });
            }
            const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [decoded.email]);
            delete result.rows[0].password


            if (!result.rows[0]) {
                return res.status(401).json({ message: "Unauthorized from middleware" });
            }
            req.user = result.rows[0];
            if (!roles.includes(result.rows[0].role)) {
                return res.status(401).json({
                    message: 'Unauthorized'
                });
            }
            next();

        } catch (error) {
            return res.status(401).json({ message: "Unauthorized from middleware" });

        }




    }
}

export default auth