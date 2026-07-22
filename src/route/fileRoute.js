import { Router } from "express";
import handleSingleFileController from "../controller/fileController.js";
import upload from "../utils/upload.js";

const fileRoute = Router();

fileRoute.route("/").post(upload.single("document"),handleSingleFileController);

export default fileRoute;
