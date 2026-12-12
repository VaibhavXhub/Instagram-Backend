import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:[true, "Username is required field"],
        trim:true,
        unique:[true,"Must be Unique"],
        lowercase:[true,"Username must be in lower Case"]
    },
    email:
    {
        type:String,
        required:[true, "Email is required field"],
        trim:true,
        unique:[true,"Must be unique"],
        lowercase:[true,"Email must be in lower Case"]
    },
    password:
    {
        type:String,
        required:[true, "Password is required field"],
        trim:true,
    }
})

userSchema.pre("save",async function() // if password is modified hash it and then save it 
{
    if(this.isModified("password"))
    {
        this.password=await  bcrypt.hash(this.password,10)
    }
})

// in future agar kahi koi user dundna haii findOne() or aise methods se to bar bar comapre karne ki jagah userModel.comaprePassword("password") karke call kr skte hai and direct jo user aaya hai uska pass and jo pass phle tha usse compare ho jayega 

userSchema.methods.comparePassword = async function(candidatePassword){
    return await bcrypt.compare(candidatePassword,this.password)
}

const userModel = mongoose.model("InstaUser",userSchema)

export default userModel;
