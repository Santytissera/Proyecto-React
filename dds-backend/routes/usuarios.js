import Express from 'express';
import usuarios from '../models/usuariosModels.js';
import auth from '../auth.js';

const router = Express.Router();

router.get("/api/usuarios",
    auth.authenticateJWT,
    async function(req,res,next){
        try{
            const user = res.locals.user;
            if(user.rol !== "jefe"){
                return res.status(403).json({message: "usuario no autorizado!"});
            }
            const items = await usuarios.findAll();
            res.status(200).json(items);

        }catch(error){
            console.error(error);
            res.status(500).json({error: "Error al obtener los usuarios"});
        }
    }
);

export default router