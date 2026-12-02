
const express = require("express");
const router = express.Router();

const {
    listarResultados
} = require("../controllers/resultados.controller");

router.get("/:id_proceso", listarResultados);

module.exports = router;
