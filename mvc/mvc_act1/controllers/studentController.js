const StudentModel = require("../models/studentModel");


exports.getAllStudents = (req, res) => {
  const students = StudentModel.findAll();
  res.render("index", { students });
};


exports.showAddForm = (req, res) => {
  res.render("addStudent");
};


exports.createStudent = (req, res) => {
  StudentModel.create(req.body);
  res.redirect("/students");
};


exports.showEditForm = (req, res) => {
  const student = StudentModel.findById(Number(req.params.id));
  if (student) {
    res.render("editStudent", { student });
  } else {
    res.status(404).send("Student not found");
  }
};


exports.updateStudent = (req, res) => {
  const updated = StudentModel.update(Number(req.params.id), req.body);
  if (updated) {
    res.redirect("/students");
  } else {
    res.status(404).send("Student not found");
  }
};


exports.deleteStudent = (req, res) => {
  StudentModel.delete(Number(req.params.id));
  res.redirect("/students");
};
