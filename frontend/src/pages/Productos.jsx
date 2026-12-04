
import { useEffect, useState } from "react";

function Productos() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/api/articulos")
      .then(res => res.json())
      .then(data => setProductos(data))
      .catch(error => console.error("Error:", error));
  }, []);

  return (
    <section className="seccion productos" id="productos">
      <span className="etiqueta">NUESTRO CATÁLOGO</span>
      <h2>Productos <span>destacados</span></h2>

      <div className="rejilla-productos">
        {productos.length === 0 ? (
          <p>Todavía no hay productos registrados.</p>
        ) : (
          productos.map(producto => (
            <article className="producto" key={producto.idarticulo}>
              <div className="producto-icono">💻</div>
              <h3>{producto.nombre}</h3>
              <p>{producto.fabricante}</p>
              <strong>${Number(producto.precio).toFixed(2)}</strong>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default Productos;
