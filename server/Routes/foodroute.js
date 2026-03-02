const express = require("express");
const { addFood, getAllFoods, getFoodById, updateFood, deleteFood, getThisFood, getRequestedFood } = require("../Controllers/foodcontroller");
const authmidlleware = require('../Midlleware/authmidlleware')

const router = express.Router();

router.route("/add").post(authmidlleware, addFood);
router.route("/get").get(getAllFoods)
router.route("/:id").get(getFoodById)
router.route("/:id").put(updateFood)
router.route("/:id").delete(deleteFood)
router.route("/get/:id").put(getThisFood)

module.exports = router;