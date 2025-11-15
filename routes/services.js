const express = require("express");
const router = express.Router();
const { getAll } = require("../controllers/servicesController");

router.get("/", getAll);

module.exports = router;
