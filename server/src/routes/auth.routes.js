import { Router } from "express";
import { login, logout, signup, getme } from "../controllers/user.controllers.js";
import { authUser } from "../middlewares/auth.middleware.js";

const router = new Router()

router.post("/login",login)
router.post("/logout",logout)
router.post("/signup",signup)
router.get("/get-me",authUser, getme)

export default router;