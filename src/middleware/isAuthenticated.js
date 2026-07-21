import { secrectKey } from "../constant.js";
import jwt from "jsonwebtoken";

const isAuthenticated = (req, res, next) => {
  const bearerToken = req.headers.authorization;
 

  if (!bearerToken) {
    res.status(404).json({
      success: false,
      message: "login failed",
    });
  } else {
    const token = bearerToken.split(" ")[1];
    try {
      const verifiedToken = jwt.verify(token, secrectKey);
      //for example to send name we use req.name = "name", 
      // since we have id in "verifiedToked.id" we use that to send id to the next middleware
      req.id = verifiedToken.id;
      next();
    } catch (error) {
      res.json({
        success: false,
        message: "login failed",
      });
    }
  }
};
export default isAuthenticated;
