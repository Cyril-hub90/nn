const StudentModel = require("../models/studentModel");

exports.listStudents = (req, res) => {
  const students = StudentModel.getAll();
  res.render("students", { students });
};

exports.viewStudent = (req, res) => {
  const student = StudentModel.getById(Number(req.params.id));
  if (!student) return res.status(404).send("Student not found");
  res.render("studentDetails", { student });
};

exports.showAddForm = (req, res) => {
  res.render("addStudent");
};

exports.addStudent = (req, res) => {
  const { name, course } = req.body;
  if (!name || !course) return res.status(400).send("Name and course required");
  StudentModel.add({ name, course });
  res.redirect("/students");
};
