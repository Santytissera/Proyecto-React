import jwt from 'jsonwebtoken';

const accessTokenSecret = 'youraccesstokensecret';
const refreshTokenSecret = 'yourrefreshtokensecrethere';

const authenticateJWT = (req,res,next) =>{
    const authHeader = req.headers.authorization;

    if(authHeader){
        const token = authHeader.split(" ")[1];
        jwt.verify(token, accessTokenSecret,(err,user) => {
            if(err){
                return res.status(403).json({message:"Token no valido"})
            }
            res.locals.user = user;
            next();
        });
       
    } else {
        return res.status(401).json({message: "Acceso denegado"});
    }
;}

export default {authenticateJWT, accessTokenSecret, refreshTokenSecret };