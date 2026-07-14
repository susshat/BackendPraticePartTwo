import { Schema } from "mongoose";

const userSchema = Schema({
    name: {
        type:String,
        required : [true , "name is required"],
    },
    email: {
        type:String,
        required:[true , "email is required"],
        unique:true,
    },
    password: {
        type:String,
        required:[true , "pw is required"]
    },
    profileImg: {
        type:String,
        required:[true , "Profile image is required"]
    },
},
{
 timestamps:true,
    toJSON:{
        transform:(doc,ret)=>{
            ret.id=ret._id;
            delete ret._id;
            delete ret.__v;       
         },
    }
});

export default userSchema;