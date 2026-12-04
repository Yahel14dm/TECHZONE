const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR TODOS LOS ARTICULOS
router.get("/", (req, res) => {
    const sql = `
        SELECT
            articulos.idarticulo,
            articulos.nombre,
            articulos.precio,
            articulos.idfabricante,
            fabricantes.nombre AS fabricante,
            TO_BASE64(articulos.imagen) AS imagen_base64,
            articulos.tipo_imagen
        FROM articulos
        INNER JOIN fabricantes
        ON articulos.idfabricante = fabricantes.idfabricante
        ORDER BY articulos.idarticulo DESC
    `;

    conexion.query(sql, (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al consultar los artículos",
                error: error.message
            });
        }

        res.json(resultados);
    });
});

// CONVERTIR LA IMAGEN RECIBIDA EN BASE64 A BUFFER
function convertirImagen(imagen) {
    if (!imagen || typeof imagen !== "string") {
        return null;
    }

    // Permite recibir una imagen en formato base64 o como data URL
    const base64 = imagen.includes(",")
        ? imagen.split(",")[1]
        : imagen;

    return Buffer.from(base64, "base64");
}

// REGISTRAR UN ARTICULO
router.post("/", (req, res) => {
    const { nombre, precio, idfabricante, imagen, tipo_imagen } = req.body;

    if (!nombre || !precio || !idfabricante) {
        return res.status(400).json({
            mensaje: "Completa el nombre, precio y fabricante"
        });
    }

    const imagenBuffer = convertirImagen(imagen);

    const sql = `
        INSERT INTO articulos
        (nombre, precio, idfabricante, imagen, tipo_imagen)
        VALUES (?, ?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [
            nombre,
            precio,
            idfabricante,
            imagenBuffer,
            imagenBuffer ? tipo_imagen : null
        ],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al registrar el artículo",
                    error: error.message
                });
            }

            res.json({
                mensaje: "Artículo registrado correctamente",
                id: resultado.insertId
            });
        }
    );
});

// ACTUALIZAR UN ARTICULO
router.put("/:id", (req, res) => {
    const { nombre, precio, idfabricante, imagen, tipo_imagen } = req.body;
    const { id } = req.params;

    const imagenBuffer = convertirImagen(imagen);

    const sql = `
        UPDATE articulos
        SET
            nombre = ?,
            precio = ?,
            idfabricante = ?,
            imagen = COALESCE(?, imagen),
            tipo_imagen = COALESCE(?, tipo_imagen)
        WHERE idarticulo = ?
    `;

    conexion.query(
        sql,
        [
            nombre,
            precio,
            idfabricante,
            imagenBuffer,
            imagenBuffer ? tipo_imagen : null,
            id
        ],
        (error) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al actualizar el artículo",
                    error: error.message
                });
            }

            res.json({
                mensaje: "Artículo actualizado correctamente"
            });
        }
    );
});

// ELIMINAR UN ARTICULO
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    conexion.query(
        "DELETE FROM articulos WHERE idarticulo = ?",
        [id],
        (error) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al eliminar el artículo",
                    error: error.message
                });
            }

            res.json({
                mensaje: "Artículo eliminado correctamente"
            });
        }
    );
});

module.exports = router;