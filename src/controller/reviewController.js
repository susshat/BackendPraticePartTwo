import { Review } from "../schema/model.js";


export const reviewPost = async(req,res,next) =>{
    const result = await Review.create(req.body);
    res.status(201).json({
        success:true,
        message:"Review created sucessfully",
        result:result
    })

}

export const reviewGet =async(req,res,next)=>{
    const result = await Review.find({})
    .populate("user","name")
    .populate("product"," name price quantity");
    res.status(200).json({
        sucess:true,
        message: "Review read successfully",
        result:result
    })
}

export const reviewGetSpecific = async (req,res,next)=>{
    const result = await Review.findById(req.params.id)
    .populate("user","name")
    .populate("product","name price")
     res.status(200).json({
            sucess:true,
            message: "Review read specifically",
            result:result
    })
}

export const reviewPatch = async (req,res,next)=>{
    const result = await Review.findByIdAndUpdate(req.params.id,req.body,{new:true});
        res.status(201).json({
            sucess:true,
        message: "Review updated successfully",
        result:result
    })
}

export const reviewDelete = async(req,res,next)=>{
    const result = await Review.findByIdAndDelete(req.params.id);
      res.status(200).json({
            sucess:true,
        message: "Review deleted successfully",
        result:result
    })
}
    
