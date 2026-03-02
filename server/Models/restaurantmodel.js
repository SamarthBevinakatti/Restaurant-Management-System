const mongoose = require('mongoose')

const restaurantSchema = new mongoose.Schema({
    authId: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Auth"
    },
    name: {
        type: String,
        required: true
    },
    ownername: {
        type: String,
        required: true
    },
    contactNumber: {
        type: Number,
        required: true
    },
    email: {
        type: String,
        required: true
    },
   address: {
    type: String,
    required: true
   },
   street: {
    type: String,
    required: true
   },
   city: {
    type: String,
    required: true
   },
   state: {
    type: String,
    required: true
   },
   country: {
    type: String,
    required: true,
   },
   location: {
    type: String,
    required: true
   }

})

module.exports = mongoose.model("Restaurant", restaurantSchema)