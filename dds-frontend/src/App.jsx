import "./App.css";
import { BrowserRouter,Route,Routes,Navigate } from "react-router-dom";
import Inicio from "./componentes/inicio.jsx";
import Categorias from "./componentes/categorias.jsx";
import Menu from "./componentes/Menu.jsx";
import Footer from "./componentes/Footer.jsx";
import { Articulos } from "./componentes/articulos/Articulos.jsx";


function App() {

  return (
    <>
    <BrowserRouter>
      <Menu/>
    <div className="divBody">
      <Routes>
        <Route path="/inicio" element={<Inicio/>}/>
        <Route path="/articulos" element={<Articulos/>}/>
        <Route path="/categorias" element={<Categorias/>}/>
        <Route path="*" element={<Navigate to="/inicio" replace/>}/>
      </Routes>
    </div>
    <Footer/>
    </BrowserRouter>
    </>

  );
}

export default App
