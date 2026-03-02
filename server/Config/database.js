const mongoose = require('mongoose')

const connectDB = async () => {
    await mongoose.connect(process.env.MONGO_URI).then(()=> {
        console.log("mongodb connected")
    }).catch((error)=> {
        console.log(error.message)
    })
}

module.exports = connectDB