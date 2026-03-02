const mongoose = require('mongoose')

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  desc: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  available: {
    type: String,
    required: true
  },
  restaurant: {
    type: mongoose.Schema.Types.ObjectId, ref: "Restaurant",  requierd: true,
  },
  createdBy: {
    type: 
    mongoose.Schema.Types.ObjectId, ref:"auth",
    required: true,
   },
}, { timestamps: true })

module.exports = mongoose.model("Food", foodSchema);