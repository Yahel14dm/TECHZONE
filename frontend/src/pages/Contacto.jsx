
import { useState } from "react";

function Contacto() {
  const [formulario, setFormulario] = useState({
    nombre: "",
    email: "",
    asunto: "",
    mensaje: ""
  });

  const [estado, setEstado] = useState("inicial");
  const [cargando, setCargando] = useState(false);

  const manejarCambio = (e) => {
    const { name, value } = e.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value
    }));
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();

    setCargando(true);
    setEstado("inicial");

    try {
      const respuesta = await fetch("https://formspree.io/f/xeagoavp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          nombre: formulario.nombre,
          email: formulario.email,
          asunto: formulario.asunto,
          mensaje: formulario.mensaje
        })
      });

      const resultado = await respuesta.json();

      if (respuesta.ok) {
        setFormulario({
          nombre: "",
          email: "",
          asunto: "",
          mensaje: ""
        });

        setEstado("exito");
      } else {
        throw new Error(
          resultado.errors?.map((error) => error.message).join(", ") ||
          "No se pudo enviar el mensaje."
        );
      }
    } catch (error) {
      console.error(error);
      setEstado("error");
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="seccion contacto-seccion">

      <div className="contacto-encabezado">
        <span>ESTAMOS PARA AYUDARTE</span>
        <h1>Hablemos de <strong>tecnología</strong></h1>
        <p>
          ¿Tienes dudas sobre nuestros productos? Envíanos un mensaje.
          Nuestro equipo de TECHZONE estará encantado de atenderte.
        </p>
      </div>

      <div className="contacto-contenedor">

        <div className="contacto-informacion">
          <span className="contacto-etiqueta">TECHZONE / CONTACTO</span>

          <h2>Estamos aquí para ti.</h2>

          <p>
            Queremos ayudarte a encontrar las mejores soluciones
            tecnológicas para tus necesidades.
          </p>

          <div className="contacto-beneficio">
            <span>01</span>
            <div>
              <h3>Atención al cliente</h3>
              <p>Resolvemos tus dudas sobre nuestros productos.</p>
            </div>
          </div>

          <div className="contacto-beneficio">
            <span>02</span>
            <div>
              <h3>Información de productos</h3>
              <p>Consulta características y disponibilidad.</p>
            </div>
          </div>

          <div className="contacto-beneficio">
            <span>03</span>
            <div>
              <h3>Asesoría tecnológica</h3>
              <p>Te ayudamos a elegir la mejor opción.</p>
            </div>
          </div>
        </div>

        <div className="contacto-formulario">
          <h2>Envíanos un mensaje</h2>
          <p>Completa los siguientes campos.</p>

          <form onSubmit={manejarEnvio}>

            <div className="contacto-campo">
              <label htmlFor="nombre">Nombre completo</label>
              <input
                id="nombre"
                type="text"
                name="nombre"
                placeholder="Escribe tu nombre"
                value={formulario.nombre}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="contacto-campo">
              <label htmlFor="email">Correo electrónico</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="ejemplo@correo.com"
                value={formulario.email}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="contacto-campo">
              <label htmlFor="asunto">Asunto</label>
              <input
                id="asunto"
                type="text"
                name="asunto"
                placeholder="¿Sobre qué deseas consultar?"
                value={formulario.asunto}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="contacto-campo">
              <label htmlFor="mensaje">Mensaje</label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows="5"
                placeholder="Escribe tu mensaje..."
                value={formulario.mensaje}
                onChange={manejarCambio}
                required
              />
            </div>

            {estado === "exito" && (
              <p className="contacto-exito" role="status">
                ¡Mensaje enviado correctamente! Gracias por contactar a TECHZONE.
              </p>
            )}

            {estado === "error" && (
              <p className="contacto-error" role="alert">
                No se pudo enviar el mensaje. Tus datos siguen en el formulario.
                Intenta nuevamente.
              </p>
            )}

            <button
              type="submit"
              className="contacto-boton"
              disabled={cargando}
            >
              {cargando ? "ENVIANDO..." : "ENVIAR MENSAJE →"}
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}

export default Contacto;
