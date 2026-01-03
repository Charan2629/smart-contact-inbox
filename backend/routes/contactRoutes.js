const express = require("express");
const router = express.Router();

const {
  createContact,
  getContacts,
  markReviewed,
  deleteContact,
} = require("../controllers/contactController");

// Create contact
router.post("/", createContact);

// Get all contacts
router.get("/", getContacts);

// Mark contact as reviewed
router.patch("/:id", markReviewed);

// Delete contact
router.delete("/:id", deleteContact);

module.exports = router;
