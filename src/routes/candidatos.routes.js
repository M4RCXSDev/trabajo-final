
const express = require("express");
const router = express.Router();

const {
    listarCandidatos,
    registrarCandidato
} = require("../controllers/candidatos.controller");

router.get("/", listarCandidatos);
router.post("/", registrarCandidato);

module.exports = router;
