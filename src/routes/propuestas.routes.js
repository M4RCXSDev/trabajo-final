
const express = require("express");
const router = express.Router();

const {
    listarPropuestas,
    registrarPropuesta
} = require("../controllers/propuestas.controller");

router.get("/", listarPropuestas);
router.post("/", registrarPropuesta);

module.exports = router;
