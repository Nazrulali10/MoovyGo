const jwt = require('jsonwebtoken')

const authOwner = async(req,res,next) =>{
    try {
        const token = req.cookies.ownerjwt
        if(!token){
            return res.json({success:false , message:"token unavilable User unauthorized"})
        }
        const verifiedtoken = jwt.verify(token,process.env.JWT_SECRET_KEY)
        if(!verifiedtoken){
            return res.json({success:false , message:"invalid token User unauthorized"})
        }
        if (!req.body) req.body = {};
        req.body.userId =  verifiedtoken.id 
        next()
    } catch (error) {
        console.log(error.message)
        return res.json({success:false , message:error.message})

    }
}
module.exports = authOwner