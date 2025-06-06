import Express from 'express';
import { Op, ValidationError } from 'sequelize';
import articulos from '../models/articulosModel.js'

const router = Express.Router();

router.get("/api/articulos", async function(req,res){
    
    let where = {};
    if(req.query.Nombre != undefined && req.query.Nombre !== ""){
        where.Nombre = {
            [Op.like]: "%" + req.query.Nombre + "%",
        };
    }

    if(req.query.Activo != undefined && req.query.Activo !== ""){
        where.Activo = req.query.Activo === "true";
    }
    const Pagina = req.query.Pagina ?? 1;
    const TamanioPagina = 10;
    const {count,rows} = await articulos.findAndCountAll({
        attributes:[
            "idArticulo",
            "Nombre",
            "Precio",
            "Stock",
            "FechaAlta",
            "Activo",
        ],
        order:[["Nombre","ASC"]],
        where,
        offset:(Pagina - 1) * TamanioPagina,
        limit: TamanioPagina,
    });

    return res.json({Items:rows,RegistrosTotal:count})
});

router.get("/api/articulos/:id", async function(req, res){

    let items = await articulos.findOne({
        attributes:[
            "idArticulo",
            "Nombre",
            "Precio",
            "CodigoDeBarra",
            "IdCategoria",
            "Stock",
            "FechaAlta",
            "Activo",
        ],
        where:{idArticulo : req.params.id},
    });
    res.json(items);
});

router.post("/api/articulos/", async (req,res) => {
    try{
        let item = await articulos.create({
            Nombre: req.body.Nombre,
            Precio: req.body.Precio,
            CodigoDeBarra: req.body.CodigoDeBarra,
            IdCategoria: req.body.IdCategoria,
            Stock: req.body.Stock,
            FechaAlta: req.body.FechaAlta,
            Activo: req.body.Activo,
        });
        res.status(200).json(item.dataValues);
    }catch(error){
        if(error instanceof ValidationError){
            let messages = '';
            error.errors.forEach((x) => messages += (x.path ?? 'campo')+ ": "+x.message + '\n');
            res.status(400).json({message:messages});
        }else{
            throw error;
        };
    };
});

router.put("/api/articulos/:id", async (req,res) => {
    try{
        let item = await articulos.findOne({
            attributes:[
                "idArticulo",
                "Nombre",
                "Precio",
                "CodigoDeBarra",
                "IdCategoria",
                "Stock",
                "FechaAlta",
                "Activo",
            ],
            where:{ idArticulo: req.params.id },
        });
        /*let data = await articulos.update(
            {
                Nombre: req.body.Nombre,
                Precio: req.body.Precio,
                CodigoDeBarra: req.body.CodigoDeBarra,
                IdCategoria: req.body.IdCategoria,
                Stock: req.body.Stock,
                FechaAlta: req.body.FechaAlta,
                Activo: req.body.Activo,
            },
            {where:{ idArticulo: req.params.id } }  )*/
       
        if (!item){
            res.status(400).json({message: "Articulo no Encontrado" });
            return;
        }
        item.Nombre = req.body.Nombre;
        item.Precio = req.body.Precio;
        item.CodigoDeBarra = req.body.CodigoDeBarra;
        item.IdCategoria = req.body.IdCategoria;
        item.Stock = req.body.Stock;
        item.FechaAlta = req.body.FechaAlta;
        item.Activo = req.body.Activo;
        await item.save();
        res.sendStatus(204);
        
    }catch(error){
    if(error instanceof ValidationError){
        let messages = '';
        error.errors.forEach((x) => messages += (x.path ?? 'campo')+ ": "+x.message + '\n');
        res.status(400).json({message:messages});
        }else{
            throw error;
        }
    }
});

router.delete("/api/articulos/:id", async (req,res) => {
    let bajaFisica = false;

    if(bajaFisica){
        let filasBorradas = await articulos.destroy({
            where: { idArticulo : req.params.id},
        });

        if(filasBorradas == 1) res.sendStatus(200);
        else res.sendStatus(404);
    }else{
        try{
            let data = await articulos.sequelize.query(
                "UPDATE articulos SET Activo = case when Activo = 1 then 0 else 1 end WHERE idArticulo = :idArticulo",
                {
                    replacements: {idArticulo: +req.params.id},
                }
            );
            res.sendStatus(200);
        }catch (error){
            if(error instanceof ValidationError){
            let messages = '';
            error.errors.forEach((x) => messages += (x.path ?? 'campo')+ ": "+x.message + '\n');
            res.status(400).json({message:messages});
            }else{
                throw error;
            }
        }
    }
});

export default router