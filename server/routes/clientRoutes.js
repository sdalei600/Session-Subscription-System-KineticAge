const express = require("express");
const router = express.Router();

const {
  createClient,
  getAllClients,
  getClientById,
  updateClient,
  deleteClient,
} = require("../controllers/clientController");

router.delete("/:id", deleteClient);

// Create
router.post("/", createClient);

// Read All
router.get("/", getAllClients);

// Read One
router.get("/:id", getClientById);

// Update
router.put("/:id", updateClient);

// Delete
router.delete("/:id", deleteClient);

module.exports = router;