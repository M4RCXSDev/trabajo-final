
const { pool } = require("../config/database");

// Registrar voto
const registrarVoto = async (req, res) => {
    const conexion = await pool.getConnection();

    try {
        const { dni, id_proceso, id_candidato } = req.body;

        if (!dni || !id_proceso || !id_candidato) {
            return res.status(400).json({
                ok: false,
                message: "DNI, proceso y candidato son obligatorios"
            });
        }

        await conexion.beginTransaction();

        // Verificar trabajador activo
        const [trabajadores] = await conexion.query(
            `SELECT id_trabajador
             FROM trabajadores
             WHERE dni = ? AND estado = 'ACTIVO'`,
            [dni]
        );

        if (trabajadores.length === 0) {
            await conexion.rollback();
            return res.status(404).json({
                ok: false,
                message: "Trabajador no encontrado o inactivo"
            });
        }

        const id_trabajador = trabajadores[0].id_trabajador;

        // Verificar proceso habilitado, fecha y horario
        const [procesos] = await conexion.query(
            `SELECT id_proceso
             FROM procesos_eleccion
             WHERE id_proceso = ?
             AND estado = 'HABILITADO'
             AND fecha_eleccion = CURDATE()
             AND CURTIME() BETWEEN hora_inicio AND hora_fin`,
            [id_proceso]
        );

        if (procesos.length === 0) {
            await conexion.rollback();
            return res.status(400).json({
                ok: false,
                message: "El proceso no está habilitado o está fuera de la fecha y horario de votación"
            });
        }

        // Verificar que el candidato pertenezca al proceso
        const [candidatos] = await conexion.query(
            `SELECT id_candidato
             FROM candidatos
             WHERE id_candidato = ? AND id_proceso = ?`,
            [id_candidato, id_proceso]
        );

        if (candidatos.length === 0) {
            await conexion.rollback();
            return res.status(400).json({
                ok: false,
                message: "El candidato no pertenece a este proceso"
            });
        }

        // Verificar que el trabajador no sea candidato
        const [esCandidato] = await conexion.query(
            `SELECT id_candidato
             FROM candidatos
             WHERE id_proceso = ? AND id_trabajador = ?`,
            [id_proceso, id_trabajador]
        );

        if (esCandidato.length > 0) {
            await conexion.rollback();
            return res.status(400).json({
                ok: false,
                message: "Un candidato no puede votar en su propio proceso"
            });
        }

        // Registrar participación para evitar votos duplicados
        await conexion.query(
            `INSERT INTO participaciones (id_proceso, id_trabajador)
             VALUES (?, ?)`,
            [id_proceso, id_trabajador]
        );

        // Registrar sufragio
        await conexion.query(
            `INSERT INTO sufragios (id_proceso, id_candidato)
             VALUES (?, ?)`,
            [id_proceso, id_candidato]
        );

        await conexion.commit();

        res.status(201).json({
            ok: true,
            message: "Voto registrado correctamente"
        });

    } catch (error) {
        await conexion.rollback();

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(400).json({
                ok: false,
                message: "El trabajador ya votó en este proceso"
            });
        }

        res.status(500).json({
            ok: false,
            message: "Error al registrar el voto",
            error: error.message
        });

    } finally {
        conexion.release();
    }
};

module.exports = {
    registrarVoto
};
