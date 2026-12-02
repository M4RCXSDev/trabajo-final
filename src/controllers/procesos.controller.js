
const { pool } = require("../config/database");

// Listar procesos electorales
const listarProcesos = async (req, res) => {
    try {
        const [resultado] = await pool.query(`
            SELECT p.*, c.nombre AS nombre_comite
            FROM procesos_eleccion p
            INNER JOIN comites c ON p.id_comite = c.id_comite
            ORDER BY p.id_proceso DESC
        `);

        res.json(resultado);

    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Error al listar los procesos electorales",
            error: error.message
        });
    }
};

// Registrar proceso electoral
const registrarProceso = async (req, res) => {
    try {
        const {
            id_comite,
            nombre,
            objetivo,
            periodo,
            fecha_eleccion,
            hora_inicio,
            hora_fin,
            estado
        } = req.body;

        if (!id_comite || !nombre || !objetivo || !periodo ||
            !fecha_eleccion || !hora_inicio || !hora_fin) {
            return res.status(400).json({
                ok: false,
                message: "Todos los campos obligatorios deben completarse"
            });
        }

        if (hora_inicio >= hora_fin) {
            return res.status(400).json({
                ok: false,
                message: "La hora de inicio debe ser menor que la hora de fin"
            });
        }

        const [resultado] = await pool.query(
            `INSERT INTO procesos_eleccion
            (id_comite, nombre, objetivo, periodo, fecha_eleccion,
            hora_inicio, hora_fin, estado)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                id_comite,
                nombre,
                objetivo,
                periodo,
                fecha_eleccion,
                hora_inicio,
                hora_fin,
                estado || "PROGRAMADO"
            ]
        );

        res.status(201).json({
            ok: true,
            message: "Proceso electoral registrado correctamente",
            id_proceso: resultado.insertId
        });

    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Error al registrar el proceso electoral",
            error: error.message
        });
    }
};

module.exports = {
    listarProcesos,
    registrarProceso
};
