
import { useState } from "react";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

import Inicio from "./pages/Inicio.jsx";
import Nosotros from "./pages/Nosotros.jsx";
import MisionVision from "./pages/MisionVision.jsx";
import ServiciosProductos from "./pages/ServiciosProductos.jsx";
import ClientesAliados from "./pages/ClientesAliados.jsx";
import Galeria from "./pages/Galeria.jsx";
import Testimonios from "./pages/Testimonios.jsx";
import Contacto from "./pages/Contacto.jsx";
import RedesSociales from "./pages/RedesSociales.jsx";
import AvisoPrivacidad from "./pages/Privacidad.jsx";

import Fabricantes from "./pages/Fabricantes.jsx";
import Articulos from "./pages/Articulos.jsx";

function App() {
  const [seccionActiva, setSeccionActiva] = useState("inicio");

  const cambiarSeccion = (seccion) => {
    setSeccionActiva(seccion);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const mostrarSeccion = () => {
    switch (seccionActiva) {
      case "inicio":
        return <Inicio cambiarSeccion={cambiarSeccion} />;

      case "nosotros":
        return <Nosotros />;

      case "mision-vision":
        return <MisionVision />;

      case "servicios-productos":
        return <ServiciosProductos />;

      case "clientes-aliados":
        return <ClientesAliados />;

      case "galeria":
        return <Galeria />;

      case "testimonios":
        return <Testimonios />;

      case "contacto":
        return <Contacto />;

      case "redes-sociales":
        return <RedesSociales />;

      case "privacidad":
        return <AvisoPrivacidad />;

      case "fabricantes":
        return <Fabricantes />;

      case "articulos":
        return <Articulos />;

      default:
        return <Inicio cambiarSeccion={cambiarSeccion} />;
    }
  };

  return (
    <div className="app">

      <Header
        cambiarSeccion={cambiarSeccion}
        seccionActiva={seccionActiva}
      />

      <main>
        {mostrarSeccion()}
      </main>

      <Footer />

    </div>
  );
}

export default App;
