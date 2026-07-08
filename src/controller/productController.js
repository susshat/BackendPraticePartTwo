import { Product } from "../schema/model.js"

export const productPost = async(req,res,next) =>{
    const result = await Product.create(req.body);
    res.status(201).json({
        success:true,
        message:"Product created sucessfully",
        result:result
    })

}

export const productGet =async(req,res,next)=>{
    const result = await Product.find({});
    res.status(200).json({
        sucess:true,
        message: "Product read successfully",
        result:result
    })
}

export const productGetSpecific = async (req,res,next)=>{
    const result = await Product.findById(req.params.id)
     res.status(200).json({
            sucess:true,
            message: "Product read specifically",
            result:result
    })
}

export const productPatch = async (req,res,next)=>{
    const result = await Product.findByIdAndUpdate(req.params.id,req.body,{new:true});
        res.status(201).json({
            sucess:true,
        message: "Product updated successfully",
        result:result
    })
}

export const productDelete = async(req,res,next)=>{
    const result = await Product.findByIdAndDelete(req.params.id);
      res.status(200).json({
            sucess:true,
        message: "Product deleted successfully",
        result:result
    })
}
    
