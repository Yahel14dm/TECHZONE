
import { useEffect, useState } from "react";

function Articulos() {
  const [articulos, setArticulos] = useState([]);
  const [fabricantes, setFabricantes] = useState([]);

  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [idfabricante, setIdfabricante] = useState("");
  const [idEditar, setIdEditar] = useState(null);

  const [imagen, setImagen] = useState("");
  const [tipoImagen, setTipoImagen] = useState("");
  const [vistaPrevia, setVistaPrevia] = useState("");

  const [cargando, setCargando] = useState(true);
  const [buscarId, setBuscarId] = useState("");

  const API = "http://localhost:3001/api";

  // CARGAR ARTICULOS Y FABRICANTES
  const cargarDatos = async () => {
    try {
      setCargando(true);

      const [respuestaFabricantes, respuestaArticulos] =
        await Promise.all([
          fetch(`${API}/fabricantes`),
          fetch(`${API}/articulos`)
        ]);

      if (!respuestaFabricantes.ok || !respuestaArticulos.ok) {
        throw new Error("No se pudieron cargar los datos.");
      }

      const datosFabricantes = await respuestaFabricantes.json();
      const datosArticulos = await respuestaArticulos.json();

      setFabricantes(Array.isArray(datosFabricantes) ? datosFabricantes : []);
      setArticulos(Array.isArray(datosArticulos) ? datosArticulos : []);

    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  // SELECCIONAR IMAGEN
  const seleccionarImagen = (e) => {
    const archivo = e.target.files[0];

    if (!archivo) return;

    if (!archivo.type.startsWith("image/")) {
      alert("Selecciona un archivo de imagen válido.");
      e.target.value = "";
      return;
    }

    if (archivo.size > 5 * 1024 * 1024) {
      alert("La imagen no debe superar los 5 MB.");
      e.target.value = "";
      return;
    }

    const lector = new FileReader();

    lector.onloadend = () => {
      setImagen(lector.result);
      setVistaPrevia(lector.result);
      setTipoImagen(archivo.type);
    };

    lector.readAsDataURL(archivo);
  };

  // LIMPIAR FORMULARIO
  const limpiarFormulario = () => {
    setNombre("");
    setPrecio("");
    setIdfabricante("");
    setIdEditar(null);
    setImagen("");
    setTipoImagen("");
    setVistaPrevia("");

    const campoImagen = document.getElementById("imagen-articulo");
    if (campoImagen) campoImagen.value = "";
  };

  // GUARDAR O ACTUALIZAR
  const guardarArticulo = async (e) => {
    e.preventDefault();

    if (!nombre.trim()) {
      alert("Escribe el nombre del artículo.");
      return;
    }

    if (!idfabricante) {
      alert("Selecciona un fabricante.");
      return;
    }

    if (!Number.isFinite(Number(precio)) || Number(precio) <= 0) {
      alert("Ingresa un precio válido.");
      return;
    }

    const articulo = {
      nombre: nombre.trim(),
      precio: Number(precio),
      idfabricante: Number(idfabricante),
      imagen: imagen || null,
      tipo_imagen: tipoImagen || null
    };

    try {
      const url = idEditar
        ? `${API}/articulos/${idEditar}`
        : `${API}/articulos`;

      const respuesta = await fetch(url, {
        method: idEditar ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(articulo)
      });

      if (!respuesta.ok) {
        const errorServidor = await respuesta.json();
        throw new Error(errorServidor.mensaje || "No se pudo guardar el artículo.");
      }

      alert(
        idEditar
          ? "Artículo actualizado correctamente."
          : "Artículo registrado correctamente."
      );

      limpiarFormulario();
      setBuscarId("");
      await cargarDatos();

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // EDITAR
  const editarArticulo = (articulo) => {
    setIdEditar(articulo.idarticulo);
    setNombre(articulo.nombre);
    setPrecio(String(articulo.precio));
    setIdfabricante(String(articulo.idfabricante));

    // Mostrar la imagen que ya está guardada
    if (articulo.imagen_base64 && articulo.tipo_imagen) {
      const foto = `data:${articulo.tipo_imagen};base64,${articulo.imagen_base64}`;
      setVistaPrevia(foto);
    } else {
      setVistaPrevia("");
    }

    setImagen("");
    setTipoImagen("");

    document
      .getElementById("formulario-articulo")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  // BUSCAR ARTICULO POR ID
  const buscarArticulo = () => {
    if (!buscarId.trim()) {
      alert("Escribe el ID del artículo que deseas buscar.");
      return;
    }

    const encontrado = articulos.find(
      (articulo) =>
        Number(articulo.idarticulo) === Number(buscarId)
    );

    if (encontrado) {
      editarArticulo(encontrado);
      alert("Artículo encontrado correctamente.");
    } else {
      alert("No existe un artículo con ese ID.");
    }
  };

  // ELIMINAR
  const eliminarArticulo = async (id) => {
    if (!window.confirm("¿Deseas eliminar este artículo?")) return;

    try {
      const respuesta = await fetch(`${API}/articulos/${id}`, {
        method: "DELETE"
      });

      if (!respuesta.ok) {
        throw new Error("No se pudo eliminar el artículo.");
      }

      alert("Artículo eliminado correctamente.");

      if (idEditar === id) {
        limpiarFormulario();
      }

      await cargarDatos();

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // OBTENER FABRICANTE
  const obtenerFabricante = (articulo) => {
    if (articulo.fabricante) return articulo.fabricante;

    const fabricante = fabricantes.find(
      (item) =>
        Number(item.idfabricante) === Number(articulo.idfabricante)
    );

    return fabricante ? fabricante.nombre : "No registrado";
  };

  // FORMATO DEL PRECIO
  const formatearPrecio = (cantidad) => {
    return Number(cantidad).toLocaleString("es-MX", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  // IMAGEN DEL ARTICULO
  const obtenerImagen = (articulo) => {
    if (!articulo.imagen_base64 || !articulo.tipo_imagen) return "";

    return `data:${articulo.tipo_imagen};base64,${articulo.imagen_base64}`;
  };

  return (
    <section className="seccion" id="articulos">

      <div className="encabezado-seccion-articulos">
        <span>INVENTARIO TECHZONE</span>
        <h2>Administración de artículos</h2>
        <p>
          Registra, consulta y administra los productos
          tecnológicos de nuestra tienda.
        </p>
      </div>

      <div className="articulos-panel">

        <div className="articulos-titulo">
          <div>
            <span className="articulos-etiqueta">
              {idEditar ? "MODIFICAR PRODUCTO" : "NUEVO PRODUCTO"}
            </span>
            <h3>{idEditar ? "Editar artículo" : "Registrar artículo"}</h3>
          </div>

          <div className="articulos-icono">▣</div>
        </div>

        <form
          id="formulario-articulo"
          className="formulario-articulo"
          onSubmit={guardarArticulo}
        >

          {idEditar !== null && (
            <div className="campo-articulo">
              <label>ID del artículo</label>
              <input type="text" value={idEditar} readOnly />
            </div>
          )}

          <div className="campo-articulo">
            <label>Nombre del artículo</label>
            <input
              type="text"
              placeholder="Ejemplo: Laptop Lenovo"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>

          <div className="campo-articulo">
            <label>Precio del artículo</label>

            <div className="precio-articulo">
              <span>$</span>
              <input
                type="number"
                placeholder="Ejemplo: 8500"
                min="0.01"
                step="0.01"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="campo-articulo">
            <label>Fabricante</label>

            <select
              value={idfabricante}
              onChange={(e) => setIdfabricante(e.target.value)}
              required
            >
              <option value="">
                {cargando
                  ? "Cargando fabricantes..."
                  : fabricantes.length === 0
                    ? "No hay fabricantes registrados"
                    : "Selecciona un fabricante"}
              </option>

              {fabricantes.map((fabricante) => (
                <option
                  key={fabricante.idfabricante}
                  value={String(fabricante.idfabricante)}
                >
                  {fabricante.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="campo-articulo campo-imagen-articulo">
            <label>Fotografía del artículo</label>

            <input
              id="imagen-articulo"
              type="file"
              accept="image/*"
              onChange={seleccionarImagen}
            />

            <small>Formatos de imagen permitidos. Máximo 5 MB.</small>

            {vistaPrevia && (
              <div className="vista-previa-articulo">
                <img src={vistaPrevia} alt="Vista previa del artículo" />
              </div>
            )}

            {idEditar && (
              <small>
                Si no seleccionas otra fotografía, se conservará la actual.
              </small>
            )}
          </div>

          {fabricantes.length === 0 && !cargando && (
            <p className="aviso-articulos">
              Primero registra un fabricante en la sección Fabricantes.
            </p>
          )}

          <div className="acciones-articulos">
            <button
              className="boton-principal"
              type="submit"
              disabled={cargando || fabricantes.length === 0}
            >
              {idEditar ? "Actualizar artículo" : "+ Guardar artículo"}
            </button>

            {idEditar && (
              <button
                className="boton-cancelar-articulo"
                type="button"
                onClick={limpiarFormulario}
              >
                Cancelar
              </button>
            )}
          </div>

        </form>
      </div>

      <div className="lista-articulos">

        <div className="lista-articulos-titulo">
          <div>
            <span className="articulos-etiqueta">
              PRODUCTOS DISPONIBLES
            </span>
            <h2>Artículos registrados</h2>
          </div>

          <span className="contador-articulos">
            {articulos.length} artículos
          </span>
        </div>

        {/* BUSCADOR POR ID */}
        <div className="buscador-articulos">
          <input
            type="number"
            min="1"
            placeholder="Escribe el ID del artículo..."
            value={buscarId}
            onChange={(e) => setBuscarId(e.target.value)}
          />

          <button
            type="button"
            onClick={buscarArticulo}
            disabled={cargando}
          >
            Buscar
          </button>

          <button
            type="button"
            onClick={() => {
              setBuscarId("");
              limpiarFormulario();
            }}
          >
            Limpiar búsqueda
          </button>
        </div>

        {cargando ? (
          <p className="mensaje-articulos">Cargando artículos...</p>
        ) : articulos.length === 0 ? (
          <p className="mensaje-articulos">
            Todavía no hay artículos registrados.
          </p>
        ) : (

          <div className="tarjetas-articulos">

            {articulos.map((articulo) => (
              <article
                className="tarjeta-articulo"
                key={articulo.idarticulo}
              >

                {obtenerImagen(articulo) ? (
                  <img
                    className="imagen-tarjeta-articulo"
                    src={obtenerImagen(articulo)}
                    alt={articulo.nombre}
                  />
                ) : (
                  <div className="articulo-imagen-vacia">
                    <span>▣</span>
                    <small>Sin fotografía</small>
                  </div>
                )}

                <div className="articulo-superior">
                  <div className="articulo-avatar">▣</div>
                  <span className="articulo-id">
                    ID #{articulo.idarticulo}
                  </span>
                </div>

                <h3>{articulo.nombre}</h3>

                <div className="precio-destacado">
                  <span>PRECIO</span>
                  <strong>${formatearPrecio(articulo.precio)}</strong>
                </div>

                <div className="dato-articulo">
                  <span>Fabricante</span>
                  <strong>{obtenerFabricante(articulo)}</strong>
                </div>

                <div className="botones-articulo">
                  <button
                    className="boton-editar-articulo"
                    type="button"
                    onClick={() => editarArticulo(articulo)}
                  >
                    Editar
                  </button>

                  <button
                    className="boton-eliminar-articulo"
                    type="button"
                    onClick={() => eliminarArticulo(articulo.idarticulo)}
                  >
                    Eliminar
                  </button>
                </div>

              </article>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}

export default Articulos;
