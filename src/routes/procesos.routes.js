
const express = require("express");
const router = express.Router();

const {
    listarProcesos,
    registrarProceso
} = require("../controllers/procesos.controller");

router.get("/", listarProcesos);
router.post("/", registrarProceso);

module.exports = router;
