import jwt from "jsonwebtoken";
import dotenv from "dotenv";

const checkauth=(req,res,next) =>
{
    try{
        const token = req.headers.authorization.split(" ")[1];
        jwt.verify(token, process.env.JWTSECRET)
        next();
    }
    catch(error)
    {
        res.status(401).json({
            message: "token invalid"
        })
    }
}

export default checkauth