const express = require("express");
const path = require("path");
const studentRoutes = require("./routes/studentRoutes");

const app = express();
app.use(express.urlencoded({ extended: true })); 
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/students", studentRoutes);

app.get("/", (req, res) => res.redirect("/students"));

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
