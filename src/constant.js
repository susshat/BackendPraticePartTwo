// export const dbUrl = "mongodb://localhost:27017/dw29";
// export  const secrectKey = "dw29";

import { config } from "dotenv";

config();

export const port = process.env.PORT;
export const dbUrl = process.env.DB_URL;
export const secrectKey = process.env.secrectKey;
export const user = process.env.USER;
export const pass = process.env.PASS;
export const serverUrl = process.env.SERVER_URL;
