import jwt from "jsonwebtoken";

let info = { id: "1234" };
let secrectKey = "1234";
let expiryInfo = { expiresIn: "1d" };

//here we generated a token using jwt method
let token = jwt.sign(info, secrectKey, expiryInfo);
console.log(token);

let newToken =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEyMzQiLCJpYXQiOjE3ODQxMTY0MzcsImV4cCI6MTc4NDIwMjgzN30.t_ZR3M-4oSOTgWilYlCxi8V9fYDFzmpFnad2LKOo7Ek";

let v = jwt.verify(token, "1234");
console.log(v);
