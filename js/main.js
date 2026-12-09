
import { Student } from "./student.js";
import { StudentManager } from "./studentManager.js";
import { getStudentResult, formatMarks } from "./result.js";

const manager = new StudentManager();

const form = document.getElementById("studentForm");
const idInput = document.getElementById("studentId");
const nameInput = document.getElementById("studentName");
const emailInput = document.getElementById("studentEmail");
const marksInput = document.getElementById("studentMarks");
const message = document.getElementById("formMessage");
const tableBody = document.getElementById("studentTableBody");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");

function showMessage(text, type = "error") {
    message.textContent = text;

    message.className = type === "success"
        ? "form-message success"
        : "form-message";
}

function createCell(content, className = "") {
    const cell = document.createElement("td");
    cell.textContent = content;
    cell.className = className;

    return cell;
}

function renderStudents(students = manager.getStudents()) {
    tableBody.replaceChildren();

    students.forEach(student => {
        const row = document.createElement("tr");

        const studentCell = document.createElement("td");
        const info = document.createElement("div");

        info.className = "student-info";

        const avatar = document.createElement("span");
        avatar.className = "student-avatar";

        avatar.textContent = student.name
            .split(/\s+/)
            .slice(0, 2)
            .map(part => part[0])
            .join("")
            .toUpperCase();

        const details = document.createElement("div");

        const studentName = document.createElement("div");
        studentName.className = "student-name";
        studentName.textContent = student.name;

        const studentId = document.createElement("div");
        studentId.className = "student-id";
        studentId.textContent = student.id;

        details.append(studentName, studentId);
        info.append(avatar, details);
        studentCell.append(info);

        row.append(
            studentCell,
            createCell(student.email),
            createCell(formatMarks(student.marks), "mark-value")
        );

        const resultCell = document.createElement("td");
        const badge = document.createElement("span");

        const result = getStudentResult(student.marks);

        badge.className = result === "PASS"
            ? "result-badge result-pass"
            : "result-badge result-fail";

        badge.textContent = result;

        resultCell.append(badge);
        row.append(resultCell);

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.id = student.id;

        actionCell.append(deleteButton);
        row.append(actionCell);

        tableBody.append(row);
    });

    emptyState.hidden = students.length > 0;

    if (students.length === 0 && searchInput.value.trim()) {
        emptyState.querySelector("h4").textContent =
            "No matching student found";

        emptyState.querySelector("p").textContent =
            "Try searching with another Student ID.";
    } else {
        emptyState.querySelector("h4").textContent =
            "No student records yet";

        emptyState.querySelector("p").textContent =
            "Start by registering your first student.";
    }

    updateDashboard();

    document.getElementById("tableSummary").textContent =
        `Showing ${students.length} of ${manager.getStudents().length} students`;
}

function updateDashboard() {
    const students = manager.getStudents();

    const passed = students.filter(
        student => getStudentResult(student.marks) === "PASS"
    ).length;

    const failed = students.length - passed;

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("classAverage").textContent =
        manager.getAverageMarks().toFixed(1);

    document.getElementById("passedStudents").textContent =
        passed;

    document.getElementById("failedStudents").textContent =
        failed;

    document.getElementById("recordCount").textContent =
        `${students.length} Records`;
}

form.addEventListener("submit", event => {
    event.preventDefault();

    const id = idInput.value.trim();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const marks = Number(marksInput.value);

    if (!id || !name || !email || marksInput.value === "") {
        showMessage("Please fill in all fields.");
        return;
    }

    if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
        showMessage("Marks must be between 0 and 100.");
        return;
    }

    try {
        const student = new Student(id, name, email, marks);

        manager.addStudent(student);

        form.reset();

        showMessage("Student added successfully!", "success");

        searchInput.value = "";

        renderStudents();

        idInput.focus();

    } catch (error) {
        showMessage(error.message);
    }
});

searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim();

    const results = query
        ? manager.searchStudentById(query)
        : manager.getStudents();

    renderStudents(results);
});

document.getElementById("clearSearch").addEventListener("click", () => {
    searchInput.value = "";

    renderStudents();

    searchInput.focus();
});

tableBody.addEventListener("click", event => {
    const button = event.target.closest(".delete-button");

    if (!button) {
        return;
    }

    const student = manager.getStudents().find(
        item => item.id === button.dataset.id
    );

    if (!student) {
        return;
    }

    const confirmed = window.confirm(
        `Are you sure you want to delete ${student.name}?`
    );

    if (confirmed) {
        manager.deleteStudent(student.id);

        const query = searchInput.value.trim();

        renderStudents(
            query
                ? manager.searchStudentById(query)
                : manager.getStudents()
        );

        showMessage("Student record deleted.", "success");
    }
});

renderStudents();
