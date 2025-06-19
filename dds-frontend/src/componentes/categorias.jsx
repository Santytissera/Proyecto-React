import categoriasMockService from "../services/categorias-mock.service.js";
import { useState, useEffect } from "react";

function Categorias(){

    const titulopagina = 'Categorias';
    const [categorias,setCategorias] = useState([]);
    useEffect(() => {
        BuscarCategorias();
    },[])

    async function BuscarCategorias(){
        let data = await categoriasMockService.Buscar();
        setCategorias(data)
    };
    return(
        <>
        <div className="titulopagina">{titulopagina}</div>
        <div className="table-responsive">
            <table className="table table-bordered table-striped">
                <thead>
                    <tr>
                        <th style={{width:"40%"}}>IdCategoria</th>
                        <th style={{width:"60%"}}>Nombre</th>
                    </tr>
                </thead>
                <tbody>
                    {categorias &&
                    categorias.map((categoria) => (
                        <tr key={categoria.IdCategoria}>
                            <td>{categoria.IdCategoria}</td>
                            <td>{categoria.Nombre}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </>
    );
}

export default Categorias