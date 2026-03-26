const express= require("express");
const mongoose=require("mongoose");
const dotenv=require ("dotenv")

dotenv.config()

const app = express()
app.use(express.json())

app.get("/",(req,res)=>{
    return res.json("Hello");
})
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err))
const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})




















