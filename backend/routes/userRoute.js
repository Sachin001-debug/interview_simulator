import express from 'express'
import { getUser, loginUser, registerUser } from '../controller/userController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';


const userRouter = express.Router();

 userRouter.post("/register",  registerUser);
 userRouter.post("/login", loginUser);

 userRouter.get("/get-me", authMiddleware, getUser);
 
export default userRouter;