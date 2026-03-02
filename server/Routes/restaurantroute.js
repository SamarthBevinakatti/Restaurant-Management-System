const express = require('express');
const { AddRestaurant, GetAllResturant } = require('../Controllers/restaurantcontroller');
const authmidlleware = require("../Midlleware/authmidlleware")

const router = express.Router();


router.route("/add").post(authmidlleware, AddRestaurant)
router.route("/get").get(authmidlleware, GetAllResturant)


module.exports = router;