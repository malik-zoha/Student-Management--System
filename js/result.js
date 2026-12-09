export function calculateAverage(marks) {

    if (!Array.isArray(marks) || marks.length === 0) {
        return 0;
    }

    const total = marks.reduce(
        (sum, mark) => sum + Number(mark), 0
    );

    return Number((total / marks.length).toFixed(2));
}

export function getResult(average) {

    return Number(average) >= 50 ? "PASS" : "FAIL";

}