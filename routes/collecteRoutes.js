const express = require("express");
const router = express.Router();
const collecteController = require("../controllers/collecteController");

router.get("/", collecteController.getAllCollectes);
router.get("/:id", collecteController.getCollecte);
router.post("/", collecteController.createCollecte);
router.put("/:id", collecteController.updateCollecte);
router.delete("/:id", collecteController.deleteCollecte);

module.exports = router;
