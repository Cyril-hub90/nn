const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");


router.get("/", studentController.getAllStudents);
router.get("/add", studentController.showAddForm);
router.get("/edit/:id", studentController.showEditForm);


router.post("/add", studentController.createStudent);
router.post("/edit/:id", studentController.updateStudent);
router.post("/delete/:id", studentController.deleteStudent);

module.exports = router;
