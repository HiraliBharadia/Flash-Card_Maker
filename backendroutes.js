const express = require("express");
const router = express.Router();
const Card = require("../models/flashcardCard");

// GET all cards
router.get("/", async (req, res) => {
  const cards = await Card.find();
  res.json(cards);
});

// ADD new card
router.post("/", async (req, res) => {
  const newCard = new Card(req.body);
  const saved = await newCard.save();
  res.json(saved);
});

module.exports = router;