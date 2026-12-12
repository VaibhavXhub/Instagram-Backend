import { Router } from "express";
import * as authControllers from "../controllers/auth.controller.js"


const router = Router();


/**
 * @method POST
 * @route /api/auth/register
 * @description Register a new user
 * @access Public
  */

router.post("/register",authControllers.registerUser)

/**
 * @method POST
 * @route /api/auth/login
 * @description Login a user
 * @access Public
  */

router.post("/login",authControllers.loginUser)

export default router;