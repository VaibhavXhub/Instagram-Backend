import { Router } from "express";
import authRouter from "./auth.routes.js"
import postRouter from "./post.routes.js"

const router = Router();



/** 
 * @path /api/auth....
 */

router.use("/auth",authRouter)

/**
 * @path /api/posts....
 */


router.use("/posts",postRouter)



export default router;