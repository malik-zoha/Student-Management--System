import { calculateAverage, getResult } from "./result.js";

export class StudentManager {

    constructor() {
        this.students = [];
    }

    addStudent(student) {

        if (this.students.some(
            item => item.id.toLowerCase() === student.id.toLowerCase()
        )) {
            return false;
        }

        this.students.push(student);
        return true;
    }

    searchStudent(id) {

        return this.students.find(
            student => student.id.toLowerCase() === id.trim().toLowerCase()
        );
    }

    deleteStudent(id) {

        const oldLength = this.students.length;

        this.students = this.students.filter(
            student => student.id !== id
        );

        return this.students.length !== oldLength;
    }

    displayStudents(list = this.students) {

        const table = document.getElementById("studentTable");

        table.innerHTML = "";

        if (list.length === 0) {
            table.innerHTML = `
                <tr>
                    <td colspan="7" class="empty">
                        No matching student records found.
                    </td>
                </tr>
            `;
            return;
        }

        list.forEach(student => {

            const average = calculateAverage([student.marks]);
            const result = getResult(average);

            const row = document.createElement("tr");

            row.innerHTML = `
                <td><strong>${this.escapeHTML(student.id)}</strong></td>
                <td>${this.escapeHTML(student.name)}</td>
                <td>${this.escapeHTML(student.email)}</td>
                <td>${student.marks}</td>
                <td>${average}%</td>
                <td>
                    <span class="status ${result === "PASS" ? "pass" : "fail"}">
                        ${result}
                    </span>
                </td>
                <td>
                    <button class="delete-btn"
                    data-id="${this.escapeHTML(student.id)}">
                        Delete
                    </button>
                </td>
            `;

            table.appendChild(row);
        });

        table.querySelectorAll(".delete-btn").forEach(button => {

            button.addEventListener("click", () => {

                this.deleteStudent(button.dataset.id);

                this.displayStudents();
                this.updateStats();

            });

        });
    }

    updateStats() {

        document.getElementById("totalStudents").textContent =
            this.students.length;

        document.getElementById("passedStudents").textContent =
            this.students.filter(student =>
                getResult(calculateAverage([student.marks])) === "PASS"
            ).length;

        document.getElementById("failedStudents").textContent =
            this.students.filter(student =>
                getResult(calculateAverage([student.marks])) === "FAIL"
            ).length;
    }

    escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);

    }

}