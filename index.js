import express, { json } from "express";
import connectToMongoDb from "./src/connectToDb/connectToMongoDb.js";
import errorMessage from "./src/middleware/errorMessage.js";
import pageNotFound from "./src/middleware/pageNotFound.js";
import schoolRoute from "./src/route/schoolRoute.js";
import productRoute from "./src/route/productRoute.js";
import userRoute from "./src/route/userRoute.js";
import reviewRoute from "./src/route/reviewRoute.js";
import { port } from "./src/constant.js";
import cors from "cors";
import fileRoute from "./src/route/fileRoute.js";

const app = express(); // here we created an express application or a backend application
// const port = port;
// here we made a port for our backend application
app.listen(port, () => {
  console.log(`app is running in ${port}`);
});
connectToMongoDb();

//makes folder static so we can access images directly
app.use(express.static("public"));

//enables browser to hit api
app.use(cors());

//makes out system capabe to take json data
//always place at top level
app.use(json());

/* make api 
make route, and "use" that route to index.js */

app.use("/school", schoolRoute);
app.use("/product", productRoute);
app.use("/user", userRoute);
app.use("/review", reviewRoute);
app.use("/file", fileRoute);

app.use("", pageNotFound);

//makeing A globle error middleware
//always place it at the last
app.use(errorMessage);

/*
localhost: 8000, post =>a 
localhost: 8000, get =>b
localhost: 8000, patch =>c
localhost: 8000, delete =>d 

*/
