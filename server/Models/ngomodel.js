const mongoose = require('mongoose')

const ngoSchema = new mongoose.Schema({

    authId : {
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Auth"
    },
    name: {
        type: String,
        required: true,
    },
    registrationNumber: {
        type:String,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    contactEmail: {
        type: String,
        required: true,
    },
    contactPhone: {
        type:Number,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    website: {
        type: String
    }
})

module.exports = mongoose.model("Ngo", ngoSchema);