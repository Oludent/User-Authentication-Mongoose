require('dotenv').config()

const express = require('express')
require('./database/database')

const PORT = process.env.PORT || 4455

const app = express()
const userRouter = require('./routes/userRouter')

app.use(express.json());
app.use(userRouter)




app.listen(PORT, ()=>{
    console.log(`Server is running on PORT: ${PORT}`)
})