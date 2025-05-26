import Express from 'express'
import categoriasmock from "./routes/categoriasmock.js"
//Crear servidor
const app = Express();

//Controlar Ruta
app.get("/",(req,res) => {
    res.send("Backend Inicial dds-backend")
});


//levantar servidor
const port = 3000;
app.locals.fechaInicio = new Date();
app.use(categoriasmock)
app.use(Express.json());



app.listen(port, () =>{
    console.log(`Sitio escuchando peticiones en el puerto ${port}`)
});