let students = [
  { id: 1, name: "Juan Dela Cruz", course: "BSIT" },
  { id: 2, name: "Maria Santos", course: "BSCS" },
  { id: 3, name: "Jose Rizal", course: "BSIS" }
];
module.exports=students


module.exports = {
  getAll: () => students,
  getById: (id) => students.find(s => s.id === id),
  add: (student) => {
    student.id = students.length + 1;
    students.push(student);
  }
};
