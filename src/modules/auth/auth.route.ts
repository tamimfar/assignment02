import { Router } from "express";
import { authController } from "./auth.controller";
import auth from "../../middlewares/auth";


const router = Router();




router.post('/signup', authController.createUser);
router.post('/login', authController.loginUser);
// router.get('/getallusers', auth(), authController.getAlluser);
















const authRoute = {
    router
}
export default authRoute