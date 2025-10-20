const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");

router.get("/", studentController.listStudents);
router.get("/:id", studentController.viewStudent);
router.get("/add/new", studentController.showAddForm);
router.post("/add/new", studentController.addStudent);

module.exports = router;
