"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    id;
    name;
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    get Id() { return this.id; }
    get Name() { return this.name; }
}
class Classroom {
    students = [];
    addStudent(s) {
        this.students.push(s);
    }
    showStudents() {
        this.students.forEach(s => console.log(`${s.Id} - ${s.Name}`));
    }
    filterStudent(id) {
        return this.students.find(s => s.Id === id);
    }
    addStudentInClass(all, id) {
        const idx = all.findIndex(s => s.Id === id);
        if (idx >= 0) {
            all.splice(idx, 1);
        }
    }
}
// Mảng tất cả học sinh
let allStudents = [
    new Student(1, "huy"),
    new Student(2, "long"),
    new Student(3, "nhật"),
    new Student(4, "duy"),
    new Student(5, "sơn"),
    new Student(6, "hân")
];
// 2 lớp học
let class1 = new Classroom();
let class2 = new Classroom();
// Thêm mỗi lớp 3 học sinh
[1, 2, 3].forEach(id => class1.addStudentInClass(allStudents, id));
[4, 5, 6].forEach(id => class2.addStudentInClass(allStudents, id));
console.log("Class 1:");
class1.showStudents();
console.log("Class 2:");
class2.showStudents();
//# sourceMappingURL=bai6.js.map