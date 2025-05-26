import Express from 'express'

//Crear servidor
const app = Express();

//Controlar Ruta
app.get("/",(req,res) => {
    res.send("Backend Inicial dds-backend")
});

//levantar servidor
const port = 3000;
app.locals.fechaInicio = new Date();
app.listen(port, () =>{
    console.log(`Sitio escuchando peticiones en el puerto ${port}`)
});