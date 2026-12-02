
const express = require("express");
const router = express.Router();

const {
    registrarVoto
} = require("../controllers/votaciones.controller");

router.post("/", registrarVoto);

module.exports = router;
