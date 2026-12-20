import express from "express";
import cookieParser from "cookie-parser";

import { pool } from "./config/db.js";

import { router } from "./routes/auth.routes.js";
import { accountRouter } from "./routes/accountsSetting.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", router);
app.use("/api/account", accountRouter);
app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
