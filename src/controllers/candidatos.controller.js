
const { pool } = require("../config/database");

// Listar candidatos
const listarCandidatos = async (req, res) => {
    try {
        const [resultado] = await pool.query(`
            SELECT 
                c.id_candidato,
                c.id_proceso,
                p.nombre AS nombre_proceso,
                c.id_trabajador,
                t.dni,
                t.apellidos,
                t.nombres,
                c.numero_lista,
                c.slogan
            FROM candidatos c
            INNER JOIN procesos_eleccion p 
                ON c.id_proceso = p.id_proceso
            INNER JOIN trabajadores t 
                ON c.id_trabajador = t.id_trabajador
            ORDER BY c.id_proceso, c.numero_lista
        `);

        res.json(resultado);

    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Error al listar candidatos",
            error: error.message
        });
    }
};

// Registrar candidato
const registrarCandidato = async (req, res) => {
    try {
        const {
            id_proceso,
            id_trabajador,
            numero_lista,
            slogan
        } = req.body;

        if (!id_proceso || !id_trabajador ||
            !numero_lista || !slogan) {
            return res.status(400).json({
                ok: false,
                message: "Todos los campos son obligatorios"
            });
        }

        if (numero_lista < 1 || numero_lista > 5) {
            return res.status(400).json({
                ok: false,
                message: "El número de lista debe estar entre 1 y 5"
            });
        }

        // Verificar que el proceso exista
        const [procesos] = await pool.query(
            "SELECT id_proceso FROM procesos_eleccion WHERE id_proceso = ?",
            [id_proceso]
        );

        if (procesos.length === 0) {
            return res.status(404).json({
                ok: false,
                message: "El proceso electoral no existe"
            });
        }

        // Verificar que el trabajador exista y esté activo
        const [trabajadores] = await pool.query(
            "SELECT id_trabajador FROM trabajadores WHERE id_trabajador = ? AND estado = 'ACTIVO'",
            [id_trabajador]
        );

        if (trabajadores.length === 0) {
            return res.status(404).json({
                ok: false,
                message: "El trabajador no existe o está inactivo"
            });
        }

        // Registrar candidato
        const [resultado] = await pool.query(
            `INSERT INTO candidatos
            (id_proceso, id_trabajador, numero_lista, slogan)
            VALUES (?, ?, ?, ?)`,
            [id_proceso, id_trabajador, numero_lista, slogan]
        );

        res.status(201).json({
            ok: true,
            message: "Candidato registrado correctamente",
            id_candidato: resultado.insertId
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(400).json({
                ok: false,
                message: "El trabajador ya está inscrito en este proceso o el número de lista está ocupado"
            });
        }

        res.status(500).json({
            ok: false,
            message: "Error al registrar candidato",
            error: error.message
        });
    }
};

module.exports = {
    listarCandidatos,
    registrarCandidato
};
