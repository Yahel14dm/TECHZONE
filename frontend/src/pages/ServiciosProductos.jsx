
import { useEffect, useState } from "react";

function ServiciosProductos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const respuesta = await fetch("http://localhost:3001/api/articulos");

        if (!respuesta.ok) {
          throw new Error("No se pudieron cargar los productos");
        }

        const datos = await respuesta.json();
        setProductos(Array.isArray(datos) ? datos : []);
      } catch (error) {
        console.error(error);
        setError("No fue posible cargar los productos. Intenta más tarde.");
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  const precio = (cantidad) =>
    Number(cantidad).toLocaleString("es-MX", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  const servicios = [
    {
      numero: "01",
      icono: "◈",
      titulo: "Asesoría tecnológica",
      descripcion:
        "Te ayudamos a elegir los productos adecuados según tus necesidades y presupuesto."
    },
    {
      numero: "02",
      icono: "✦",
      titulo: "Atención al cliente",
      descripcion:
        "Brindamos atención amable y orientación para resolver tus dudas sobre nuestros productos."
    },
    {
      numero: "03",
      icono: "▣",
      titulo: "Variedad de productos",
      descripcion:
        "Contamos con diferentes opciones de tecnología, computadoras y accesorios."
    }
  ];

  return (
    <section className="seccion servicios-productos">

      {/* ENCABEZADO */}
      <header className="sp-encabezado">
        <span className="sp-etiqueta">TECHZONE / SOLUCIONES</span>
        <h1>Servicios y <span>productos</span></h1>
        <p>
          Tecnología, innovación y soluciones para acompañarte
          en cada una de tus actividades.
        </p>
      </header>

      {/* SERVICIOS */}
      <div className="sp-bloque">
        <div className="sp-titulo-bloque">
          <div>
            <span className="sp-numero-seccion">01 / SERVICIOS</span>
            <h2>¿Qué ofrecemos?</h2>
          </div>
          <p>Estamos aquí para ayudarte.</p>
        </div>

        <div className="sp-servicios">
          {servicios.map((servicio) => (
            <article className="sp-tarjeta-servicio" key={servicio.numero}>
              <span className="sp-numero">{servicio.numero}</span>
              <div className="sp-icono">{servicio.icono}</div>
              <h3>{servicio.titulo}</h3>
              <p>{servicio.descripcion}</p>
            </article>
          ))}
        </div>
      </div>

      {/* PRODUCTOS */}
      <div className="sp-bloque">
        <div className="sp-titulo-bloque">
          <div>
            <span className="sp-numero-seccion">02 / CATÁLOGO</span>
            <h2>Nuestros productos</h2>
          </div>
          <p>Descubre lo que tenemos para ti.</p>
        </div>

        {cargando ? (
          <p className="sp-mensaje">Cargando productos...</p>
        ) : error ? (
          <p className="sp-mensaje sp-error">{error}</p>
        ) : productos.length === 0 ? (
          <div className="sp-vacio">
            <span>▣</span>
            <h3>Catálogo en preparación</h3>
            <p>Aún no hay productos registrados.</p>
          </div>
        ) : (
          <div className="sp-productos">
            {productos.map((producto) => (
              <article
                className="sp-tarjeta-producto"
                key={producto.idarticulo}
              >
                <div className="sp-imagen-contenedor">
                  {producto.imagen_base64 && producto.tipo_imagen ? (
                    <img
                      src={`data:${producto.tipo_imagen};base64,${producto.imagen_base64}`}
                      alt={producto.nombre}
                      className="sp-imagen"
                    />
                  ) : (
                    <div className="sp-sin-imagen">
                      <span>▣</span>
                      <small>Imagen no disponible</small>
                    </div>
                  )}

                  <span className="sp-etiqueta-producto">
                    TECHZONE
                  </span>
                </div>

                <div className="sp-info-producto">
                  <span className="sp-categoria">PRODUCTO TECNOLÓGICO</span>

                  <h3>{producto.nombre}</h3>

                  <div className="sp-fabricante">
                    <span>Fabricante</span>
                    <strong>{producto.fabricante || "No registrado"}</strong>
                  </div>

                  <div className="sp-precio">
                    <span>PRECIO</span>
                    <strong>${precio(producto.precio)}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

    </section>
  );
}

export default ServiciosProductos;
