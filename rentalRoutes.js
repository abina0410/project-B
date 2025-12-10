
const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { requestRental, getMyRentals } = require("../controllers/rentalController");

router.post("/request", auth, requestRental);
router.get("/mine", auth, getMyRentals);

module.exports = router;