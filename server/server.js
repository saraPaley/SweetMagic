require("dotenv").config()
const express = require("express")
const cors = require("cors")
const corsOptions = require("./config/corsOptions")
const connectDB = require("./config/dbConn")
const mongoose = require("mongoose")
const PORT = process.env.PORT || 7002

const app = express()
connectDB()

//middlewares
app.use(cors(corsOptions))
app.use(express.json())
app.use(express.static("public"))


app.use("/api/products", require("./routes/productRoutes"))
app.use("/api/auth", require("./routes/authRoutes"))
app.use("/api/baskets", require("./routes/basketRoutes"))



mongoose.connection.once('open', () => {
    console.log('Connected to MongoDB')
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
})

mongoose.connection.on('error', err => {
    console.log(err)
})



