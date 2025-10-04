import mongoose from 'mongoose'


 const userSchema = new mongoose.Schema({
userName:{
    type:String ,
    required:[true,'please provide unique user name'],
      unique:true
},password:{
    type:String,
    required:[true, 'password is essential'],
    
},
email:{
type:String,
required:[true,'enter email'],
unique:true
},
isVerified:{
    type:Boolean,
    default:false,
},
isAdmin:{
    type:Boolean,
    default:false
},
forgotPasswordToken:{
type:String
},
forgotPasswordTokenExpiry:{
    type:Date
},
verifyToken:{
    type:String
},
verifyTokenExpiry:{
    type:Date
}

})
export const User = mongoose.models.users || mongoose.model('users',userSchema);
