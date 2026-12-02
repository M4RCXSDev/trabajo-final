
const { pool } = require("../config/database");

// Consultar resultados electorales
const listarResultados = async (req, res) => {
    try {
        const { id_proceso } = req.params;

        const [resultado] = await pool.query(
            `SELECT
                p.id_proceso,
                p.nombre AS proceso,
                c.id_candidato,
                t.nombres,
                t.apellidos,
                c.numero_lista,
                COUNT(s.id_sufragio) AS total_votos
            FROM candidatos c
            INNER JOIN procesos_eleccion p
                ON c.id_proceso = p.id_proceso
            INNER JOIN trabajadores t
                ON c.id_trabajador = t.id_trabajador
            LEFT JOIN sufragios s
                ON c.id_candidato = s.id_candidato
                AND s.id_proceso = p.id_proceso
            WHERE p.id_proceso = ?
            GROUP BY
                p.id_proceso,
                p.nombre,
                c.id_candidato,
                t.nombres,
                t.apellidos,
                c.numero_lista
            ORDER BY total_votos DESC`,
            [id_proceso]
        );

        res.json(resultado);

    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Error al consultar los resultados",
            error: error.message
        });
    }
};

module.exports = {
    listarResultados
};
