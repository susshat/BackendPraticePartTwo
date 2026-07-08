import { Router } from "express";
import { productDelete, productGet, productGetSpecific, productPatch, productPost } from "../controller/productController.js";


const productRoute = Router()

productRoute
.route("/")
.post(productPost)
.get(productGet)

productRoute
.route("/:id")
.get(productGetSpecific)
.patch(productPatch)
.delete(productDelete)

export default productRoute;