import "dotenv/config"

import jwt from "jsonwebtoken"

let SECRET_KEY = process.env.SECRET_KEY
function authMiddleware(req,res,next){

    let token = req.headers.authorization;
    if(!token)
    {
        return res.json({error:"Token not found"})
    }
    token = token.split(" ")[1];

    let decoded = jwt.verify(token,SECRET_KEY);
    if(!decoded)
    {
        return res.json({error:"Invalid token"})
    }
    req.user = decoded;
    next();
  
}
export default authMiddleware