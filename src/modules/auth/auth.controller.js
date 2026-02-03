import { Router } from 'express'
import {  login, signup } from './auth.service.js';
const router = Router(); 


//signup
router.post("/signup", async (req, res, next) => {
    const users = await signup(req.body)
    return res.status(201).json({ message: "User created successfully", users})
})

//login
router.post("/login", async (req, res, next) => {
    const user = await login(req.body)
    return res.status(200).json({ message: "User login successfully", user })
})



export default router