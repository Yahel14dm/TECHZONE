
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR TODOS LOS FABRICANTES
router.get("/", (req, res) => {
    conexion.query("SELECT * FROM fabricantes", (error, resultados) => {
        if (error) {
            return res.status(500).json(error);
        }

        res.json(resultados);
    });
});

// REGISTRAR UN FABRICANTE
router.post("/", (req, res) => {
    const { nombre, pais, fecha_fundacion } = req.body;

    const sql = `
        INSERT INTO fabricantes (nombre, pais, fecha_fundacion)
        VALUES (?, ?, ?)
    `;

    conexion.query(sql, [nombre, pais, fecha_fundacion], (error, resultado) => {
        if (error) {
            return res.status(500).json(error);
        }

        res.json({
            mensaje: "Fabricante registrado correctamente",
            id: resultado.insertId
        });
    });
});

// ACTUALIZAR UN FABRICANTE
router.put("/:id", (req, res) => {
    const { nombre, pais, fecha_fundacion } = req.body;
    const { id } = req.params;

    const sql = `
        UPDATE fabricantes
        SET nombre = ?, pais = ?, fecha_fundacion = ?
        WHERE idfabricante = ?
    `;

    conexion.query(sql, [nombre, pais, fecha_fundacion, id], (error, resultado) => {
        if (error) {
            return res.status(500).json(error);
        }

        res.json({
            mensaje: "Fabricante actualizado correctamente"
        });
    });
});

// ELIMINAR UN FABRICANTE
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    conexion.query(
        "DELETE FROM fabricantes WHERE idfabricante = ?",
        [id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Fabricante eliminado correctamente"
            });
        }
    );
});

module.exports = router;
