const express = require('express');
const router = express.Router();
const Contact = require('../models/contact');

// POST API
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const newContact = new Contact({ name, email, message });
    await newContact.save();

    res.status(200).json({ msg: "Message saved successfully" });
  } catch {
    res.status(500).json({ error: "Something went wrong" });
  }
});

module.exports = router;
