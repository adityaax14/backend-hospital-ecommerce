import mongoose from "mongoose"

const userSchema= new mongoose.Schema({
  username:{
    type:String,
    required:true,

  },
  email:String,
  isActive: Boolean,
  password:{
    type:String,
    required:[true,"password is required"]
  }
},
{
  timestamps:true
}
)

export const User =mongoose.model("User",userSchema)