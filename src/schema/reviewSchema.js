import { Schema } from "mongoose";

const reviewSchema = Schema({
    product: {
        type:String,
        required : [true , "product is required"],
    },
    user: {
        type:String,
        required:[true , "user is required"]
    },
    description: {
        type:String,
        required:[true , "description is required"]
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

export default reviewSchema;