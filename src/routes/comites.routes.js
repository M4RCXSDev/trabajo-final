
const express = require("express");
const router = express.Router();

const {
    listarComites,
    registrarComite
} = require("../controllers/comites.controller");

router.get("/", listarComites);
router.post("/", registrarComite);

module.exports = router;
