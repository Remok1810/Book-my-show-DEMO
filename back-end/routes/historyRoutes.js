const express = require("express");
const { getHistory, deleteHistoryItem, clearHistory } = require("../controllers/historyController");

const router = express.Router();

router.get("/", getHistory);
router.delete("/delete/:id", deleteHistoryItem);
router.delete("/clear", clearHistory);

module.exports = router;
