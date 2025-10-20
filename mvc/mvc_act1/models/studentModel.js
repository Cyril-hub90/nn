let students = [
{ id: 1, name: "Alice", age: 20, course: "BSIT" },
{ id: 2, name: "Bob", age: 21, course: "BSCS" }
];
class StudentModel {
static findAll() {
return students;
}
static findById(id) {
return students.find(student => student.id === id);
}
static create(newStudent) {
newStudent.id = students.length + 1;
students.push(newStudent);
return newStudent;
}
static update(id, updatedData) {
const index = students.findIndex(s => s.id === id);
if (index !== -1) {
students[index] = { ...students[index], ...updatedData };
return students[index];
}
return null;
}
static delete(id) {
const index = students.findIndex(s => s.id === id);
if (index !== -1) {
return students.splice(index, 1);
}
return null;
}
}
module.exports = StudentModel;