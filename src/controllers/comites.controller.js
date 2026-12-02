
const { pool } = require("../config/database");

// Listar comités
const listarComites = async (req, res) => {
    try {
        const [resultado] = await pool.query(
            "SELECT * FROM comites ORDER BY id_comite DESC"
        );

        res.json(resultado);

    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Error al listar los comités",
            error: error.message
        });
    }
};

// Registrar comité
const registrarComite = async (req, res) => {
    try {
        const { nombre, descripcion, estado } = req.body;

        if (!nombre) {
            return res.status(400).json({
                ok: false,
                message: "El nombre del comité es obligatorio"
            });
        }

        const [resultado] = await pool.query(
            "INSERT INTO comites (nombre, descripcion, estado) VALUES (?, ?, ?)",
            [nombre, descripcion || null, estado || "ACTIVO"]
        );

        res.status(201).json({
            ok: true,
            message: "Comité registrado correctamente",
            id_comite: resultado.insertId
        });

    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Error al registrar el comité",
            error: error.message
        });
    }
};

module.exports = {
    listarComites,
    registrarComite
};
