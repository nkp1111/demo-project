import express from "express";

import router from "./services/route.js";
import db from "./config/db.config.js";
import connectDatabase from "./config/db.config.js";
import { errorMiddleware } from "./middleware/error.middleware.js";

const app = express();

const port = process.env.PORT || 3000;

app.use(router);

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

app.use(errorMiddleware);

connectDatabase()
  .then(() => {
    console.log("Database connected");
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error("Unable to connect to the database:", error);
  });
