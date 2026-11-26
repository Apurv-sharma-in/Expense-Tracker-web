const jwt = require('jsonwebtoken');
const secretKey = process.env.JWT_SECRET;

const authentication = (req,res,next)=>{
    try {
        const token = req.header('Authorization');
        if(!token){
            return res.status(401).json({message:"No token provided"});
        }
        
        const decode = jwt.verify(token,secretKey);
        req.user=decode;
        next();


    } catch (error) {
          return res.status(401).json({ message: 'Invalid token' });
    }
}
module.exports= authentication;