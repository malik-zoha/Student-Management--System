
import { Student } from "./student.js";

export class StudentManager {
    constructor() {
        this.students = [];
        this.loadStudents();
    }

    addStudent(student) {
        if (!(student instanceof Student)) {
            throw new Error("Invalid student record.");
        }

        const exists = this.students.some(
            item => item.id.toLowerCase() === student.id.toLowerCase()
        );

        if (exists) {
            throw new Error("This Student ID already exists.");
        }

        this.students.push(student);
        this.saveStudents();
    }

    getStudents() {
        return [...this.students];
    }

    searchStudentById(id) {
        const searchId = id.trim().toLowerCase();

        return this.students.filter(student =>
            student.id.toLowerCase().includes(searchId)
        );
    }

    deleteStudent(id) {
        const oldLength = this.students.length;

        this.students = this.students.filter(
            student => student.id.toLowerCase() !== id.toLowerCase()
        );

        if (this.students.length === oldLength) {
            return false;
        }

        this.saveStudents();
        return true;
    }

    getAverageMarks() {
        if (this.students.length === 0) {
            return 0;
        }

        const total = this.students.reduce(
            (sum, student) => sum + student.marks, 0
        );

        return total / this.students.length;
    }

    saveStudents() {
        localStorage.setItem(
            "campusAtelierStudents",
            JSON.stringify(this.students)
        );
    }

    loadStudents() {
        try {
            const data = JSON.parse(
                localStorage.getItem("campusAtelierStudents") || "[]"
            );

            if (!Array.isArray(data)) {
                this.students = [];
                return;
            }

            this.students = data.map(item =>
                new Student(item.id, item.name, item.email, item.marks)
            );

        } catch {
            this.students = [];
        }
    }
}
