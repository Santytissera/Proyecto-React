import React,{useState, useEffect} from 'react';
import moment from "moment";
import ArticulosBuscar from "./ArticulosBuscar";
import ArticulosRegistro from './ArticulosRegistro';
import ArticulosListado from './ArticulosListado';
import { articulosService } from "../../services/articulos.service.js";
import { categoriasService } from "../../services/categorias.service.js";
import modalDialogService from '../../services/modalDialog.service.js';
// import categoriasMockService from "../../services/categorias-mock.service.js";

  function Articulos(){
    const TituloAccionABMC = {
        A: "(Agregar)",
        B: "(Eliminar",
        M: "(Modificar)",
        C: "(Consultar)",
        L: "(Listado)",
    };

    const [AccionABMC,setAccionABMC ] = useState("L")

    const[Nombre , setNombre] = useState("");
    const[Activo, setActivo] = useState("");
    const[Items,setItems] = useState(null);
    const[Item, setItem] = useState(null);
    const[RegistrosTotal, setRegistrosTotal] = useState(0);
    const[Pagina, setPagina] = useState(1);
    const[Paginas,setPaginas]= useState([]);
    const[Categorias,setCategorias] = useState(null);

    useEffect(() => {
        async function BuscarCategorias(){
            let data = await categoriasService.Buscar();
            setCategorias(data);
        }
        BuscarCategorias();
    },[])

    async function Buscar(_pagina){
        if(_pagina && _pagina !== Pagina){
            setPagina(_pagina);
        }
        else{
            _pagina = Pagina;
        }
        modalDialogService.BloquearPantalla(true);

        const data = await articulosService.Buscar(Nombre,Activo,_pagina);
        modalDialogService.BloquearPantalla(false);
        setItems(data.Items);
        setRegistrosTotal(data.RegistrosTotal);
        const arrPaginas = [];
        for (let i = 1; i<= Math.ceil(data.RegistrosTotal / 10); i++){
            arrPaginas.push(i);
        }
        setPaginas(arrPaginas);
        modalDialogService.Alert("Buscando...");
    }

    async function BuscarPorId(item,AccionABMC){
        const data = await articulosService.BuscarPorId(item);
        setItem(data);
        setAccionABMC(AccionABMC);
    }

    function Consultar(item){
        BuscarPorId(item,"C");
    }

    function Modificar(item){
        if(!item.Activo){
            modalDialogService.Alert("No puede modificarse un registro Inactivo.");
            return;
        }

        BuscarPorId(item, "M");
    }

    async function Agregar(){
        setAccionABMC("A");
        setItem({
            IdArticulo: 0,
            Nombre: '',
            Precio: '',
            Stock: '',
            CodigoDeBarra: '',
            IdCategoria: '',
            FechaAlta: moment(new Date()).format("YYYY-MM-DD"),
            Activo: true,
        });
        //alert("preparando el Alta");
    }

    function Imprimir(){
        window.print()
        //En desarrollo...
    }

    async function ActivarDesactivar(item){
        modalDialogService.Confirm(
            "Esta seguro que quiere "+ (item.Activo ? "desactivar" : "Activar") + " el registro?" ,
            undefined,
            undefined,
            undefined,
            async () => {
                await articulosService.ActivarDesactivar(item);
                await Buscar();
            }
        );
    }

    async function Grabar(item){
        try {
            await articulosService.Grabar(item)
            
        } catch (error) {
            alert(error?.response?.data?.messagge ?? error.toString())
            return;
        }
        await Buscar();
        Volver();

        setTimeout(() => {
            alert("Registro " +
                (AccionABMC === "A" ? "agregado" : "modificado") + " Correctamente. "
            );
        },0);
    }

    function Volver(){
        setAccionABMC("L");
    }
    
    return(
    <div>
      <div className="tituloPagina">
        Articulos <small>{TituloAccionABMC[AccionABMC]}</small>
      </div>

      {AccionABMC === "L" && <ArticulosBuscar
        Nombre={Nombre}
        setNombre={setNombre}
        Activo={Activo}
        setActivo={setActivo}
        Buscar={Buscar}
        Agregar={Agregar}
      />}

      {AccionABMC === "L" && Items?.length > 0 &&
      <ArticulosListado
        {...{
          Items,
          Consultar,
          Modificar,
          ActivarDesactivar,
          Imprimir,
          Pagina,
          RegistrosTotal,
          Paginas,
          Buscar,
        }}
        />}

        {AccionABMC === "L" && Items?.length === 0 &&
        <div className="alert alert-info mensajesAlert">
                <i className="fa fa-exclamation-sign"></i>
                No se encontraron registros...
        </div>
        }

        {AccionABMC !== "L" &&
        <ArticulosRegistro
            {...{ AccionABMC, Categorias, Item, Grabar, Volver }}
        />}
    </div>
  );
}
export default Articulos ;