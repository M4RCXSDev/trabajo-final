
const { pool } = require("../config/database");

// Listar trabajadores
const listarTrabajadores = async (req, res) => {
    const [resultado] = await pool.query(
        "SELECT * FROM trabajadores ORDER BY id_trabajador DESC"
    );

    res.json(resultado);
};



// Registrar trabajadores
const registrarTrabajador = async (req, res) => {
    const {
        dni,
        apellidos,
        nombres,
        genero,
        fecha_nacimiento,
        tipo_contrato
    } = req.body;

    const sql = `
        INSERT INTO trabajadores
        (dni, apellidos, nombres, genero, fecha_nacimiento, tipo_contrato)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    await pool.query(sql, [
        dni,
        apellidos,
        nombres,
        genero,
        fecha_nacimiento,
        tipo_contrato
    ]);

    res.json({
        ok: true,
        message: "Trabajador registrado correctamente"
    });
};

module.exports = {
    listarTrabajadores,
    registrarTrabajador
};

