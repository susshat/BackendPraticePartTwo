import { model } from "mongoose";
import productSchema from "./productSchema.js";
import schoolSchema from "./schoolSchema.js";
import userSchema from "./userSchema.js";
import reviewSchema from "./reviewSchema.js";


export const School = model("School",schoolSchema);
export const Product = model("Product",productSchema);
export const User = model("User",userSchema);
export const Review = model("Review",reviewSchema);
