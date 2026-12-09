import { Student } from "./student.js";
import { StudentManager } from "./studentManager.js";

const manager = new StudentManager();

const form = document.getElementById("studentForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", event => {

    event.preventDefault();

    const id = document.getElementById("studentId").value.trim();

    const name = document.getElementById("studentName").value.trim();

    const email = document.getElementById("studentEmail").value.trim();

    const marks = Number(
        document.getElementById("studentMarks").value
    );

    if (marks < 0 || marks > 100 || !Number.isFinite(marks)) {

        showMessage("Marks must be between 0 and 100.", "error");
        return;

    }

    const student = new Student(id, name, email, marks);

    if (!manager.addStudent(student)) {

        showMessage(
            "This Student ID already exists.",
            "error"
        );

        return;
    }

    manager.displayStudents();
    manager.updateStats();

    form.reset();

    showMessage("Student added successfully!", "success");

});

document.getElementById("searchBtn").addEventListener("click", () => {

    const id = document.getElementById("searchId").value.trim();

    if (!id) {
        showMessage("Please enter a Student ID.", "error");
        return;
    }

    const student = manager.searchStudent(id);

    manager.displayStudents(student ? [student] : []);

    showMessage(
        student ? "Student record found." : "No student found.",
        student ? "success" : "error"
    );

});

document.getElementById("showAllBtn").addEventListener("click", () => {

    document.getElementById("searchId").value = "";

    manager.displayStudents();

    showMessage("Showing all student records.", "success");

});

function showMessage(text, type) {

    message.textContent = text;
    message.className = `message ${type}`;

}

manager.displayStudents();
manager.updateStats();