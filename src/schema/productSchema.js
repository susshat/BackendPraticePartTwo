import { Schema } from "mongoose";

const productSchema = Schema({
    name: {
        type:String,
        required : [true , "name is required"],
    },
    price: {
        type:Number,
        required:[true , "location is required"]
    },
    quantity: {
        type:Number,
        required:[true , "phone is required"]
    },
        isDamaged: {
        type:Boolean,
        required:[true , "phone is required"]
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

export default productSchema;