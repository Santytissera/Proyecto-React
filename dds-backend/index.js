import Express from 'express';
import cors from 'cors';
//import categoriasmock from "./routes/categoriasmock.js";
import inicializarBase from './models/DBInit.js';
import categoriasRouter from "./routes/categorias.js";
import articulosRouter from "./routes/articulos.js";
import seguridadRouter from "./routes/seguridad.js";
import usuariosRouter from "./routes/usuarios.js";
import {fileURLToPath} from 'url';
import path from 'path';

//Crear servidor
const app = Express();

//Controlar Ruta
app.get("/",(req,res) => {
    res.send("Backend Inicial dds-backend")
});

app.get("/_isalive",(req,res) =>{
    res.status(200).json("Ejecutandose desde: localhost:3000")
})

app.get("/urlinexistente",(req,res) =>{
    res.status(404).send("No encontrada!")
})

const currentFile = fileURLToPath(import.meta.url);
const executedFile = process.argv[1];

//levantar servidor
const port = 3000;
app.locals.fechaInicio = new Date();
app.use(Express.json());
//app.use(categoriasmock);
app.use(categoriasRouter);
app.use(articulosRouter);
app.use(seguridadRouter);
app.use(usuariosRouter);

app.use(
    cors({
        origin: "*", //  origin: 'https://dds-frontend.azurewebsites.net'
    })
);



if(currentFile === executedFile){
    inicializarBase().then(() => {
        app.listen(port, () =>{
        console.log(`Sitio escuchando peticiones en el puerto ${port}`);
        });
    });
};

export default app