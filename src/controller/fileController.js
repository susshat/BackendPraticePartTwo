import { serverUrl } from "../constant.js";

const handleSingleFileController = (req, res, next) => {
  //send link to postman

  const link = `${serverUrl}/${req.file.filename}`;

  res.json({
    success: true,
    message: "File uploaded successfully",
    result: link,
  });
};

export default handleSingleFileController;
