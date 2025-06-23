import "./App.css";
import { BrowserRouter,Route,Routes,Navigate } from "react-router-dom";
import Inicio from "./componentes/inicio.jsx";
import Categorias from "./componentes/categorias.jsx";
import Menu from "./componentes/Menu.jsx";
import Footer from "./componentes/Footer.jsx";
import Articulos from "./componentes/articulos/Articulos.jsx"
import ModalDialog from "./componentes/ModalDialog.jsx"
import Usuarios from "./componentes/Usuarios.jsx";
import RequireAuth from "./componentes/RequireAuth.jsx" ;
import Login from "./componentes/login/Login.jsx";



function App() {

  return (
    <>
    <BrowserRouter>
      <ModalDialog/>
      <Menu/>
    <div className="divBody">
      <Routes>
        <Route path="/inicio" element={<Inicio/>}/>
        <Route path="/articulos" element={<Articulos/>}/>
        <Route path="/categorias" element={<Categorias/>}/>
        <Route path ="/usuarios" element={<RequireAuth>
          <Usuarios/>
        </RequireAuth>}/>
        <Route path="/login/:componentFrom" element={<Login/>}/>
        <Route path="*" element={<Navigate to="/inicio" replace/>}/>

      </Routes>
    </div>
    <Footer/>
    </BrowserRouter>
    </>

  );
}

export default App
