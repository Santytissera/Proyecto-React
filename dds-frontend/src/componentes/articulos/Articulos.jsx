import React,{useState, useEffect} from 'react';
import moment from "moment";
import ArticulosBuscar from "./ArticulosBuscar";
import ArticulosRegistro from './ArticulosRegistro';
import ArticulosListado from './ArticulosListado';
import categoriasMockService from "../../services/categorias-mock.service.js";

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
            let data = await categoriasMockService.Buscar();
            setCategorias(data);
        }
        BuscarCategorias();
    },[])

    async function Buscar(){
        setAccionABMC("L");
        setItems([
            {
                IdArticulo: 108,
                Nombre: "ADAPTADOR USB WIFI TL-WN722N",
                Precio: 219.0,
                CodigoDeBarra: "0693536405046",
                IdCategoria: 9,
                Stock: 898,
                FechaAlta: "2017-01-23T00:00:00",
                Activo: false,
            },
            {
                IdArticulo: 139,
                Nombre: "AIRE ACONDICIONADO DAEWOO 3200FC DWT23200FC",
                Precio: 5899.0,
                CodigoDeBarra: "0779816944014",
                IdCategoria: 7,
                Stock: 668,
                FechaAlta: "2017-01-04T00:00:00",
                Activo: true,
            },

        ]);
        setRegistrosTotal(2);
        setPaginas([1])
        alert("Buscando...");
    }

    async function BuscarPorId(item,AccionABMC){
        setAccionABMC(AccionABMC);
        setItem(item);
        if(AccionABMC === "C"){
            alert("Consultando...");
        }
        if(AccionABMC === "M"){
            alert("Preparando la Modificacion...");
        }
    }

    function Consultar(item){
        BuscarPorId(item,"C");
    }

    function Modificar(item){
        if(!item.Activo){
            alert("No puede modificarse un registro Inactivo.");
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
        alert("preparando el Alta");
    }

    function Imprimir(){
        window.print()
        //En desarrollo...
    }

    async function ActivarDesactivar(item){
        const resp = window.confirm(
            "Esta seguro que quiere "+ (item.Activo ? "desactivar" : "Activar") + " el registro?" 
        );
        if(resp){
            alert("Activando/Desactivando...");
        }
    }

    async function Grabar(item){
        alert(
            "Registro " + (AccionABMC === "A" ? "Agregado" : "Modificado") + " Correctamente."
        );

        Volver();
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
export { Articulos };