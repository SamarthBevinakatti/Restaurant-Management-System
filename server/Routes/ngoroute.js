const express = require('express')
const {  addNgo, getAllNgo } = require('../Controllers/ngocontroller')
const authmidlleware = require('../Midlleware/authmidlleware')

const router = express.Router()

router.route("/add").post(authmidlleware, addNgo)
router.route("/get").get(authmidlleware, getAllNgo)

module.exports = router;