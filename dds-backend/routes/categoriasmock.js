import Express, { application } from "express";

const router = Express.Router();
let arr_CategoriasMock = [
{
    "idCategoria": 1,
    "Nombre": "ACCESORIOS"
},
{
    "idCategoria": 2,
    "Nombre": "AUDIO"
},
{
    "idCategoria": 3,
    "Nombre": "CELULARES"
},
{
    "idCategoria": 4,
    "Nombre": "CUIDADO PERSONAL"
},
{
    "idCategoria": 5,
    "Nombre": "DVD"
},
{
    "idCategoria": 6,
    "Nombre": "FOTOGRAFIA"
},
{
    "idCategoria": 7,
    "Nombre": "FRIO-CALOR"
},
{
    "idCategoria": 8,
    "Nombre": "GPS"
},
{
    "idCategoria": 9,
    "Nombre": "INFORMATICA"
},
{
    "idCategoria": 10,
    "Nombre": "LED-LCD"
}
];

router.get('/api/categoriasmock',async function(req,res){
    const nombre = req.query.nombre;

    if(nombre){
        const categorias = arr_CategoriasMock.filter(
            (x) => x.Nombre == nombre
        );
        res.json(categorias);
    }else{
        res.json(arr_CategoriasMock)
    }

});


router.get('/api/categoriasmock/:id',async function(req,res){
    let categoria = arr_CategoriasMock.find(
        (x) => x.idCategoria == req.params.id
    );
    if (categoria) res.json(categoria);
    else res.status(400).json({message:'categoria no encontrada'});
});

router.post("/api/categoriasmock/",(req,res) =>{
    const {nombre} = req.body
    let categoria = {
        nombre,
        idCategoria: Math.floor(Math.random()*100000),
    };

    arr_CategoriasMock.push(categoria);

    res.status(201).json(categoria);
});

router.put("/api/categoriasmock/:id",(req,res) =>{
    let categoria = arr_CategoriasMock.find(
        (x) => x.idCategoria == req.params.id
    );

    if(categoria){
        const {Nombre} = req.body;
        categoria.Nombre = Nombre;
        res.json({message: "Categoria Actualizada"}); 
        

    }else{
        res.status(404).json({message: "Categoria no Encontrada"})
    }
});

router.delete("/api/categoriasmock/:id",(req,res) =>{
    let categoria = arr_CategoriasMock.find(
        (x)=> x.idCategoria == req.params.id
    );

    if(categoria){
        arr_CategoriasMock = arr_CategoriasMock.filter(
            (x) => x.idCategoria != req.params.id
        );
        res.json({message: "categoria eliminada"});
    }else{
        res.status(404).json({message:"Categoria no encontrada"})
    }
});

export default router