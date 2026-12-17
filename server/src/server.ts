import express from "express";

import { pool } from "./config/db.js";

import { router } from "./routes/auth.routes.js";

const app = express();

app.use(express.json());
app.use("/api/auth", router);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
