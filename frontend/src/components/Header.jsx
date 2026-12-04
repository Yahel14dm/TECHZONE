
import { useState } from "react";

function Header({ cambiarSeccion, seccionActiva }) {
  const [administracionAbierta, setAdministracionAbierta] = useState(false);

  const opciones = [
    { id: "inicio", nombre: "Inicio" },
    { id: "nosotros", nombre: "Sobre nosotros" },
    { id: "mision-vision", nombre: "Misión y visión" },
    { id: "servicios-productos", nombre: "Servicios y productos" },
    { id: "clientes-aliados", nombre: "Clientes y aliados" },
    { id: "galeria", nombre: "Galería" },
    { id: "testimonios", nombre: "Testimonios" },
    { id: "contacto", nombre: "Contacto" },
    { id: "redes-sociales", nombre: "Redes sociales" },
    { id: "privacidad", nombre: "Aviso de privacidad" }
  ];

  const seleccionarSeccion = (id) => {
    cambiarSeccion(id);
    setAdministracionAbierta(false);
  };

  return (
    <header className="encabezado">
      <div className="contenedor-header">

        <div className="logo">
          <span>TECH</span>ZONE
        </div>

        <nav className="menu">

          {opciones.map((opcion) => (
            <button
              type="button"
              key={opcion.id}
              className={
                seccionActiva === opcion.id ? "menu-activo" : ""
              }
              onClick={() => seleccionarSeccion(opcion.id)}
            >
              {opcion.nombre}
            </button>
          ))}

          <div className="menu-administracion">

            <button
              type="button"
              className={
                ["fabricantes", "articulos"].includes(seccionActiva)
                  ? "menu-activo"
                  : ""
              }
              onClick={() =>
                setAdministracionAbierta(!administracionAbierta)
              }
            >
              Administración
              <span className="flecha-menu">
                {administracionAbierta ? " ▲" : " ▼"}
              </span>
            </button>

            {administracionAbierta && (
              <div className="submenu-administracion">

                <button
                  type="button"
                  className={
                    seccionActiva === "fabricantes" ? "menu-activo" : ""
                  }
                  onClick={() => seleccionarSeccion("fabricantes")}
                >
                  Fabricantes
                </button>

                <button
                  type="button"
                  className={
                    seccionActiva === "articulos" ? "menu-activo" : ""
                  }
                  onClick={() => seleccionarSeccion("articulos")}
                >
                  Artículos
                </button>

              </div>
            )}

          </div>

        </nav>
      </div>
    </header>
  );
}

export default Header;
