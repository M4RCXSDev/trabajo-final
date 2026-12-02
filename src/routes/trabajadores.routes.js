const express = require("express");
const router = express.Router();

const {
    listarTrabajadores,
    registrarTrabajador
} = require("../controllers/trabajadores.controller");

router.get("/", listarTrabajadores);
router.post("/", registrarTrabajador);

module.exports = router;