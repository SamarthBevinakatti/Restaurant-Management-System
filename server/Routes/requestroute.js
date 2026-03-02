const express = require("express");
const router = express.Router();

const {
  getRestaurantRequests,
  getNgoRequests,
  updateRequestStatus,
} = require("../Controllers/requestcontroller");

const authmidlleware = require("../Midlleware/authmidlleware");

router.get("/restaurant", authmidlleware, getRestaurantRequests);
router.get("/ngo", authmidlleware, getNgoRequests);
router.put("/update/:id", authmidlleware, updateRequestStatus);

module.exports = router;
