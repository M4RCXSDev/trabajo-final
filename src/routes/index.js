
const express = require("express");
const router = express.Router();

const trabajadoresRoutes = require("./trabajadores.routes");
const comitesRoutes = require("./comites.routes");
const procesosRoutes = require("./procesos.routes");
const candidatosRoutes = require("./candidatos.routes");
const propuestasRoutes = require("./propuestas.routes");
const votacionesRoutes = require("./votaciones.routes");
const resultadosRoutes = require("./resultados.routes");

router.use("/trabajadores", trabajadoresRoutes);
router.use("/comites", comitesRoutes);
router.use("/procesos", procesosRoutes);
router.use("/candidatos", candidatosRoutes);
router.use("/propuestas", propuestasRoutes);
router.use("/votaciones", votacionesRoutes);
router.use("/resultados", resultadosRoutes);

router.get("/", (req, res) => {
    res.json({
        ok: true,
        message: "API REST SOLPERU funcionando correctamente"
    });
});

module.exports = router;
