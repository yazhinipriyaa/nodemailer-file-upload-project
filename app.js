const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(express.json());

const mailRoutes = require("./routes/mailRoutes");

app.use("/api/mail", mailRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});