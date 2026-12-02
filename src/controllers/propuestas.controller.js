
const { pool } = require("../config/database");

// Listar propuestas
const listarPropuestas = async (req, res) => {
    try {
        const [resultado] = await pool.query(`
            SELECT
                p.id_propuesta,
                p.id_candidato,
                t.nombres,
                t.apellidos,
                c.numero_lista,
                p.numero_propuesta,
                p.descripcion
            FROM propuestas p
            INNER JOIN candidatos c
                ON p.id_candidato = c.id_candidato
            INNER JOIN trabajadores t
                ON c.id_trabajador = t.id_trabajador
            ORDER BY p.id_candidato, p.numero_propuesta
        `);

        res.json(resultado);

    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Error al listar las propuestas",
            error: error.message
        });
    }
};

// Registrar propuesta
const registrarPropuesta = async (req, res) => {
    try {
        const {
            id_candidato,
            numero_propuesta,
            descripcion
        } = req.body;

        if (!id_candidato || !numero_propuesta || !descripcion) {
            return res.status(400).json({
                ok: false,
                message: "Todos los campos son obligatorios"
            });
        }

        if (numero_propuesta < 1 || numero_propuesta > 3) {
            return res.status(400).json({
                ok: false,
                message: "El número de propuesta debe estar entre 1 y 3"
            });
        }

        // Verificar que el candidato exista
        const [candidatos] = await pool.query(
            "SELECT id_candidato FROM candidatos WHERE id_candidato = ?",
            [id_candidato]
        );

        if (candidatos.length === 0) {
            return res.status(404).json({
                ok: false,
                message: "El candidato no existe"
            });
        }

        // Registrar propuesta
        const [resultado] = await pool.query(
            `INSERT INTO propuestas
            (id_candidato, numero_propuesta, descripcion)
            VALUES (?, ?, ?)`,
            [id_candidato, numero_propuesta, descripcion]
        );

        res.status(201).json({
            ok: true,
            message: "Propuesta registrada correctamente",
            id_propuesta: resultado.insertId
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(400).json({
                ok: false,
                message: "Ese número de propuesta ya está registrado para este candidato"
            });
        }

        res.status(500).json({
            ok: false,
            message: "Error al registrar la propuesta",
            error: error.message
        });
    }
};

module.exports = {
    listarPropuestas,
    registrarPropuesta
};
