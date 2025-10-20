const express = require("express");
const path = require("path");
const studentRoutes = require("./routes/studentRoutes");

const app = express();


app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


app.get("/", (req, res) => {
  res.send("Welcome to Express Midterm Exam Lab");
});

app.use("/students", studentRoutes);


app.listen(3000, () => {
  console.log("http://localhost:3000");
});
