import { User } from "../schema/model.js";
import bcrypt from "bcrypt";

export const userPost = async (req, res, next) => {
  //here we hased the password
  req.body.password = await bcrypt.hash(req.body.password, 10);
  const result = await User.create(req.body);
  res.status(201).json({
    success: true,
    message: "User created sucessfully",
    result: result,
  });
};

export const userGet = async (req, res, next) => {
  const result = await User.find({});
  res.status(200).json({
    sucess: true,
    message: "User read successfully",
    result: result,
  });
};

export const userGetSpecific = async (req, res, next) => {
  const result = await User.findById(req.params.id);
  res.status(200).json({
    sucess: true,
    message: "User read specifically",
    result: result,
  });
};

export const userPatch = async (req, res, next) => {
  const result = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.status(201).json({
    sucess: true,
    message: "User updated successfully",
    result: result,
  });
};

export const userDelete = async (req, res, next) => {
  const result = await User.findByIdAndDelete(req.params.id);
  res.status(200).json({
    sucess: true,
    message: "User deleted successfully",
    result: result,
  });
};

export const userLoginController = async (req, res, next) => {
  //here we are trying to retrive a particulat object with the specific email
  //its basically searching for a singular person data with a unique email
  const result = await User.findOne({ email: req.body.email });

  if (!result) {
    //in case the email doesnt match we send error
    res.status(401).json({
      sucess: false,
      message: "invalid login",
    });
  } else {
    //in case the emaill matches we need to compare the password with the data base password

    //here were comparing the passwords from postman/frontend with database password using bcrypt.compare()
    const checkPassword = await bcrypt.compare(
      req.body.password,
      result.password,
    );

    if (!checkPassword) {
      //in case the password doesnt match we send error
      res.status(401).json({
        sucess: false,
        message: "invalid login",
      });
    } else {
      //in case the password matches
      res.status(200).json({
        sucess: true,
        message: "login success",
        result: result,
      });
    }
  }
};
export const myProfileController = async (req, res, next) => {};
