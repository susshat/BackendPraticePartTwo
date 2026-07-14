import { Router } from "express";
import { myProfileController, userDelete, userGet, userGetSpecific, userLoginController, userPatch, userPost } from "../controller/userController.js";


const userRoute = Router()

userRoute
.route("/")
.post(userPost)
.get(userGet)

userRoute
.route("/login")
.post(userLoginController)

userRoute
.route("/my-profile")
.post(myProfileController)

userRoute
.route("/:id")
.get(userGetSpecific)
.patch(userPatch)
.delete(userDelete)

export default userRoute;