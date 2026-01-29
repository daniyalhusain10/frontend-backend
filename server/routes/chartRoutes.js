// routes/chartRoutes.js
const express = require("express");
const router = express.Router();
const { getLast7DaysChart } = require("../controllers/chartController");

router.get("/last-7-days", getLast7DaysChart);

module.exports = router;
