
const imagenesGaleria = [
  {
    categoria: "Computación",
    descripcion: "Equipos para estudiar, trabajar y jugar.",
    imagen:
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=900",
  },
  {
    categoria: "Laptops",
    descripcion: "Potencia y rendimiento en cualquier lugar.",
    imagen:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900",
  },
  {
    categoria: "Audífonos",
    descripcion: "Disfruta de un sonido envolvente.",
    imagen:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
  },
  {
    categoria: "Accesorios gaming",
    descripcion: "Teclados y accesorios para tus partidas.",
    imagen:
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=900",
  },
  {
    categoria: "Smartphones",
    descripcion: "Tecnología y conectividad en tus manos.",
    imagen:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900",
  },
  {
    categoria: "Tecnología",
    descripcion: "Dispositivos para facilitar tu día a día.",
    imagen:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900",
  },
];

function Galeria() {
  return (
    <section className="seccion galeria-seccion">
      <div className="galeria-encabezado">
        <span>CONOCE TECHZONE</span>
        <h2>Galería</h2>
        <p>
          Explora nuestra selección de productos y accesorios
          tecnológicos diseñados para tu mundo digital.
        </p>
      </div>

      <div className="galeria-grid">
        {imagenesGaleria.map((producto, index) => (
          <article className="galeria-tarjeta" key={index}>
            <div className="galeria-imagen">
              <img
                src={producto.imagen}
                alt={producto.categoria}
                loading="lazy"
              />
            </div>

            <div className="galeria-info">
              <span>TECHZONE / 0{index + 1}</span>
              <h3>{producto.categoria}</h3>
              <p>{producto.descripcion}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="galeria-pie">
        <h3>La tecnología que necesitas, en un solo lugar.</h3>
        <p>Descubre todos nuestros productos en Servicios y productos.</p>
      </div>
    </section>
  );
}

export default Galeria;
