const express = require("express");
require("dotenv").config();
const app = express();
app.get("/", (req, res) => {
  res.send("thaw zin htet");
});
app.listen(process.env.PORT, () =>
  console.log("server is running at port", `${process.env.PORT}`),
);
