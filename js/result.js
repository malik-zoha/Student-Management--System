
export function getStudentResult(marks) {
    return Number(marks) >= 50 ? "PASS" : "FAIL";
}

export function formatMarks(marks) {
    return Number(marks).toFixed(2).replace(/\.00$/, "");
}

