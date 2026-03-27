import Token from '../models/blacklist.model.js'
import jwt from 'jsonwebtoken'
export const authUser = async (req,res,next)=>{
    try {
        const token = req.cookies.token

        if(!token){
            return res.status(401).json({  // Use 401, not 500
                message: `Authentication required`
            })
        }
        
        const isTokenblackListed = await Token.findOne({token})

        if(isTokenblackListed){
            return res.status(401).json({
                message: 'Token is invalid'
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next()
    } catch (error) {
        return res.status(401).json({ 
            message: `Authentication failed: ${error.message}`
        })
    }
}