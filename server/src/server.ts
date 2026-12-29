import express from "express";
import cookieParser from "cookie-parser";

import { router } from "./routes/auth.routes.js";
import { accountRouter } from "./routes/accountsSetting.routes.js";
import { workspaceRouter } from "./routes/workspace.routes.js";
import { trashRouter } from "./routes/trash.routes.js";

import { errorHandler } from "./middleware/error.middleware.js";

import { startTrashCleanup } from "./utils/trashCleanup.js";

const app = express();

startTrashCleanup();

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", router);
app.use("/api/account", accountRouter);
app.use("/api/workspace", workspaceRouter);
app.use("/api/workspace/trash", trashRouter);
app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
