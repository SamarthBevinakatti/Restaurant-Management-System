const cookieParser = require('cookie-parser');
require("dotenv").config()
const express = require('express');
const connectDB = require('./Config/database');
const app = express()
const authRoute = require("./Routes/authroute")
const foodRoute = require("./Routes/foodroute")
const resturantRoute = require('./Routes/restaurantroute')
const ngoRoute = require('./Routes/ngoroute')
const requestRoute = require("./Routes/requestroute")
const cors = require('cors')








app.use(express.json())
app.use(express.urlencoded({extended: true}));
app.use(cookieParser())

const corsOption = {
    origin: "http://localhost:5173",
    credentials: true
}
app.use(cors(corsOption))

app.use("/api/auth", authRoute)
app.use("/api/food", foodRoute)
app.use("/api/restaurant", resturantRoute)
app.use("/api/ngo", ngoRoute)
app.use("/api/request", requestRoute)




const port = process.env.PORT;

app.listen(port, ()=> {
    connectDB();
    console.log("server running")
})