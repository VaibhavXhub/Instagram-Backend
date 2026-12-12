import { verifyToken } from "../utils/auth.utils.js"

export const authenticate = async (req,res,next)=>{
    const token = req.cookies.token

    if(!token)
    {
        return res.status(401).json({
            message:"Unauthorized access"
        })
    }

    try {
        const decoded = verifyToken(token)
        req.user=decoded
        next()
    } catch (error) {
        return res.status(404).json({
            message:error.message
        })
    }
}