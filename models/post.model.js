const mongoose=require("mongoose");

const mongoose = require("mongoose")

const postSchema = new mongoose.Schema({
  title:String,
  status:String,
  priority:String,
  Author:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"User",
    index:true
  }
})

postSchema.index({ status:1 , priority:1 })

module.exports = mongoose.model("Post", postSchema)
