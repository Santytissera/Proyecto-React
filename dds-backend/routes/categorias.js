import Express from 'express';
import categorias from '../models/categoriasModel.js';
import { Op } from 'sequelize';
const router = Express.Router();

router.get("/api/categorias",async (req, res) =>{
    try{
        const categoriass = await categorias.findAll();
        res.json(categoriass);

    }catch(error){
        console.error(error);
        res.status(500).json({error: "Error al obtener las categorias"});
    }
});

router.get("/api/categorias/:id", async (req,res) =>{
    try{
        const idCat = req.params.id
        const categoria = await categorias.findAll({
            where:{
                idCategoria:{[Op.eq] : idCat}
            }
        })
        res.status(200).json(categoria);
    }catch(error){
        console.error(error);
        res.status(500).json({error:"Categoria no encontrada"})
    }
});

export default router