const pasteModel = require("../models/pastes.model");
const jwt = require('jsonwebtoken');

async function createPaste(req, res) {
  const { title, content } = req.body;



  await pasteModel.create({
    title,
    content,
    createdAt: new Date().toString(),
    userId:req.userId
  });
  res.status(201).json({ message: "Paste created successfully" });
}

async function getAllPastes(req, res) {


  const pastes = await pasteModel.find({userId:req.userId});
  res.status(200).json({ message: "All pastes fetched successfully", pastes });
}

async function getPasteById(req, res) {
  const userId = req.userId;

  const id = req.params.id;
  const paste = await pasteModel.findOne({ _id: id, userId });
  res.status(200).json({ message: "Paste fetched successfully", paste });
}

async function updatePaste(req, res) {
  const userId = req.userId;

  const id = req.params.id;
  const { title, content } = req.body;
  await pasteModel.findOneAndUpdate({ _id: id, userId }, { title, content });
  res.status(200).json({ message: "Paste updated successfully" });
}

async function deletePaste(req, res) {
  const userId = req.userId;

  const id = req.params.id;
  await pasteModel.findOneAndDelete({ _id: id, userId });
  res.status(200).json({ message: "Paste deleted successfully" });
}

module.exports = {
  createPaste,
  getAllPastes,
  getPasteById,
  updatePaste,
  deletePaste,
};
