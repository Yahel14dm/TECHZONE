
import { useEffect, useState } from "react";

function Fabricantes() {
  const [fabricantes, setFabricantes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [pais, setPais] = useState("");
  const [fecha, setFecha] = useState("");
  const [idEditar, setIdEditar] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [buscarId, setBuscarId] = useState("");

  const cargarFabricantes = async () => {
    try {
      setCargando(true);

      const respuesta = await fetch(
        "http://localhost:3001/api/fabricantes"
      );

      if (!respuesta.ok) {
        throw new Error("No se pudieron cargar los fabricantes");
      }

      const datos = await respuesta.json();
      setFabricantes(Array.isArray(datos) ? datos : []);
    } catch (error) {
      console.error("Error:", error);
      alert("No se pudieron cargar los fabricantes.");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarFabricantes();
  }, []);

  // LIMPIAR FORMULARIO
  const limpiarFormulario = () => {
    setIdEditar(null);
    setNombre("");
    setPais("");
    setFecha("");
  };

  // GUARDAR O ACTUALIZAR FABRICANTE
  const guardarFabricante = async (e) => {
    e.preventDefault();

    const fabricante = {
      nombre,
      pais,
      fecha_fundacion: fecha || null
    };

    try {
      const url = idEditar
        ? `http://localhost:3001/api/fabricantes/${idEditar}`
        : "http://localhost:3001/api/fabricantes";

      const respuesta = await fetch(url, {
        method: idEditar ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(fabricante)
      });

      if (!respuesta.ok) {
        throw new Error("No se pudo guardar el fabricante");
      }

      alert(
        idEditar
          ? "Fabricante actualizado correctamente"
          : "Fabricante registrado correctamente"
      );

      limpiarFormulario();
      await cargarFabricantes();
    } catch (error) {
      alert(error.message);
    }
  };

  // BUSCAR FABRICANTE POR ID
  const buscarFabricante = () => {
    if (!buscarId.trim()) {
      alert("Escribe el ID del fabricante que deseas buscar.");
      return;
    }

    const encontrado = fabricantes.find(
      (fabricante) =>
        Number(fabricante.idfabricante) === Number(buscarId)
    );

    if (encontrado) {
      editarFabricante(encontrado);
      alert("Fabricante encontrado correctamente.");
    } else {
      alert("No existe un fabricante con ese ID.");
      limpiarFormulario();
    }
  };

  // EDITAR FABRICANTE
  const editarFabricante = (fabricante) => {
    setIdEditar(fabricante.idfabricante);
    setNombre(fabricante.nombre);
    setPais(fabricante.pais);

    setFecha(
      fabricante.fecha_fundacion
        ? String(fabricante.fecha_fundacion).slice(0, 10)
        : ""
    );

    document
      .getElementById("formulario-fabricante")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  // ELIMINAR FABRICANTE
  const eliminarFabricante = async (id) => {
    if (!window.confirm("¿Deseas eliminar este fabricante?")) {
      return;
    }

    try {
      const respuesta = await fetch(
        `http://localhost:3001/api/fabricantes/${id}`,
        { method: "DELETE" }
      );

      if (!respuesta.ok) {
        throw new Error(
          "No se pudo eliminar. Comprueba si tiene artículos relacionados."
        );
      }

      alert("Fabricante eliminado correctamente");

      if (idEditar === id) {
        limpiarFormulario();
      }

      await cargarFabricantes();
    } catch (error) {
      alert(error.message);
    }
  };

  // FORMATEAR FECHA
  const formatearFecha = (fecha) => {
    if (!fecha) return "No registrada";

    const fechaTexto = String(fecha).slice(0, 10);
    const partes = fechaTexto.split("-");

    if (partes.length !== 3) return fechaTexto;

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
  };

  return (
    <section className="seccion" id="fabricantes">

      <div className="encabezado-seccion-fabricantes">
        <span>GESTIÓN DE EMPRESA</span>
        <h2>Administración de fabricantes</h2>
        <p>
          Registra y administra las marcas y fabricantes
          disponibles en TECHZONE.
        </p>
      </div>

      {/* FORMULARIO */}
      <div className="fabricantes-panel">

        <div className="fabricantes-titulo">
          <div>
            <span className="fabricantes-etiqueta">
              {idEditar ? "MODIFICAR INFORMACIÓN" : "NUEVO REGISTRO"}
            </span>

            <h3>
              {idEditar ? "Editar fabricante" : "Registrar fabricante"}
            </h3>
          </div>

          <div className="fabricantes-icono">⚙</div>
        </div>

        <form
          id="formulario-fabricante"
          className="formulario-fabricante"
          onSubmit={guardarFabricante}
        >

          {idEditar !== null && (
            <div className="campo-fabricante">
              <label>ID del fabricante</label>
              <input type="text" value={idEditar} readOnly />
            </div>
          )}

          <div className="campo-fabricante">
            <label>Nombre del fabricante</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ejemplo: Samsung"
              required
            />
          </div>

          <div className="campo-fabricante">
            <label>País de origen</label>
            <input
              type="text"
              value={pais}
              onChange={(e) => setPais(e.target.value)}
              placeholder="Ejemplo: Corea del Sur"
              required
            />
          </div>

          <div className="campo-fabricante">
            <label>Fecha de fundación</label>
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
            />
          </div>

          <div className="acciones-fabricante">
            <button className="boton-principal" type="submit">
              {idEditar ? "Actualizar fabricante" : "+ Guardar fabricante"}
            </button>

            {idEditar && (
              <button
                className="boton-cancelar-fabricante"
                type="button"
                onClick={limpiarFormulario}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      {/* LISTA DE FABRICANTES */}
      <div className="lista-fabricantes">

        <div className="lista-fabricantes-titulo">
          <div>
            <span className="fabricantes-etiqueta">
              BASE DE DATOS
            </span>
            <h2>Fabricantes registrados</h2>
          </div>

          <span className="contador-fabricantes">
            {fabricantes.length} registrados
          </span>
        </div>

        {/* BUSCADOR POR ID */}
        <div className="buscador-fabricantes">
          <input
            type="number"
            min="1"
            placeholder="Escribe el ID del fabricante..."
            value={buscarId}
            onChange={(e) => setBuscarId(e.target.value)}
          />

          <button
            type="button"
            onClick={buscarFabricante}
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
          <p className="mensaje-fabricantes">
            Cargando fabricantes...
          </p>
        ) : fabricantes.length === 0 ? (
          <p className="mensaje-fabricantes">
            Todavía no hay fabricantes registrados.
          </p>
        ) : (
          <div className="tarjetas-fabricantes">

            {fabricantes.map((fabricante) => (
              <article
                className="tarjeta-fabricante"
                key={fabricante.idfabricante}
              >

                <div className="fabricante-superior">
                  <div className="fabricante-avatar">
                    {fabricante.nombre.charAt(0).toUpperCase()}
                  </div>

                  <span className="fabricante-id">
                    ID #{fabricante.idfabricante}
                  </span>
                </div>

                <h3>{fabricante.nombre}</h3>

                <div className="dato-fabricante">
                  <span>País de origen</span>
                  <strong>{fabricante.pais}</strong>
                </div>

                <div className="dato-fabricante">
                  <span>Fecha de fundación</span>
                  <strong>
                    {formatearFecha(fabricante.fecha_fundacion)}
                  </strong>
                </div>

                <div className="botones-fabricante">
                  <button
                    className="boton-editar-fabricante"
                    type="button"
                    onClick={() => editarFabricante(fabricante)}
                  >
                    Editar
                  </button>

                  <button
                    className="boton-eliminar-fabricante"
                    type="button"
                    onClick={() =>
                      eliminarFabricante(fabricante.idfabricante)
                    }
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

export default Fabricantes;
