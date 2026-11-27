const mongoose = require('mongoose')
const URI = process.env.MONGODB_URI



mongoose.connect(URI)
.then(()=>{
    console.log(`Connected successfully to Database`)
})
.catch((error)=>{
    console.log(`Failed connecting to Database`, error.message)

})