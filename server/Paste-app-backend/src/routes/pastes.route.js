const express = require('express'); 
const pasteController = require('../controllers/pastes.controller');    

const router = express.Router();    

router.post("/", pasteController.createPaste);

router.get("/", pasteController.getAllPastes);

router.get("/:id", pasteController.getPasteById);

router.patch("/:id", pasteController.updatePaste);

router.delete("/:id", pasteController.deletePaste);

module.exports = router;