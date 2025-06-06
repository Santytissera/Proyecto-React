import Express from 'express';
import jwt from 'jsonwebtoken';
import auth from '../auth.js';

const router = Express.Router();

const users = [
    {
        usuario: "admin",
        clave: "123",
        rol: "jefe",
    },
    {
        usuario:"juan",
        clave:"123",
        rol:"empleado",
    },
];

let refreshTokens = [];

 /*router.post('/api/login', (req, res) => {
  const { usuario, clave } = req.body;
  console.log(usuario, clave);
  res.send('Login recibido');
}); */

router.post('/api/login',(req,res) => {

    const {usuario, clave} = req.body;

    const user = users.find((u) =>{
        return u.usuario === usuario && u.clave === clave;
    });


    if(user){
        const accessToken = jwt.sign(
            {usuario: user.usuario, rol: user.rol},
            auth.accessTokenSecret,
            {expiresIn: "20m"}
        );

        const refreshToken = jwt.sign(
            {usuario: user.usuario, rol: user.rol},
            auth.refreshTokenSecret
        );

        refreshTokens.push(refreshToken);

        res.status(200).json({
            accessToken,
            refreshToken,
            message: "Bienvendio "+ user.usuario + "(Rol: "+ user.rol + ")",
        });
    }else{
        res.status(401).json({message:"Usuario o clave incorrectos"});
    } 
});

router.post("/api/logout", (req,res) => {
    let message = null;
    const authHeader = req.header.authorization;
    let token = null;
    if(authHeader){
        token = authHeader.split(" ")[1];
    }

    if(refreshTokens.includes(token)){
        message = "usuario deslogueado correctamente!";
    }else{
        message = "Logout inválido!";
    }

    refreshTokens = refreshTokens.filter((t) => t !== token);
    res.json({message});
});

router.post("/api/refreshtoken",(req,res) => {
    const {refreshToken} = req.body;

    if(!refreshToken){
        return res.sendStatus(401);
    }

    if(!refreshTokens.includes(refreshToken)){
        return res.sendStatus(403);
    }

    jwt.verify(refreshToken,auth.refreshTokenSecret,(err,user) =>{
        if(err){
            return res.sendStatus(403);
        }

        const accessToken = jwt.sign(
            {usuario: user.usuario, rol: user.rol},
            auth.accessTokenSecret,
            {expiresIn:"20m"}
        );

        res.json({
            accessToken,
        });
    });
});

export default router