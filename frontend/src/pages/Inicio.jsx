
function Inicio({ cambiarSeccion }) {
  return (
    <section className="inicio-hero">
      <div className="inicio-contenido">
        <span className="inicio-etiqueta">
          ✦ BIENVENIDO A TECHZONE
        </span>

        <h1>
          La tecnología
          <br />
          del <span>futuro</span>
        </h1>

        <div className="inicio-linea"></div>

        <p>
          Encuentra computadoras, accesorios y dispositivos
          tecnológicos para llevar tu experiencia al siguiente nivel.
        </p>

        <button
          className="inicio-boton"
          onClick={() => cambiarSeccion("servicios-productos")}
        >
          EXPLORAR PRODUCTOS
          <span> → </span>
        </button>

        <div className="inicio-beneficios">
          <div>
            <strong>01</strong>
            <span>Innovación</span>
          </div>

          <div>
            <strong>02</strong>
            <span>Calidad</span>
          </div>

          <div>
            <strong>03</strong>
            <span>Tecnología</span>
          </div>
        </div>
      </div>

      <div className="inicio-visual">
        <div className="inicio-circulo">
          <div className="inicio-circulo-interior">
            <span className="inicio-icono">⌘</span>
            <span className="inicio-texto-visual">TECHZONE</span>
            <span className="inicio-subtexto-visual">
              TECHNOLOGY STORE
            </span>
          </div>
        </div>

        <div className="inicio-etiqueta-flotante inicio-etiqueta-uno">
          <span>✦</span> INNOVACIÓN
        </div>

        <div className="inicio-etiqueta-flotante inicio-etiqueta-dos">
          <span>⚡</span> ALTO RENDIMIENTO
        </div>
      </div>
    </section>
  );
}

export default Inicio;
