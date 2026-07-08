import { Router } from "express";
import { reviewDelete, reviewGet, reviewGetSpecific, reviewPatch, reviewPost } from "../controller/reviewController.js";


const reviewRoute = Router()

reviewRoute
.route("/")
.post(reviewPost)
.get(reviewGet)

reviewRoute
.route("/:id")
.get(reviewGetSpecific)
.patch(reviewPatch)
.delete(reviewDelete)

export default reviewRoute;