function getStudentName() {
    return prompt("Enter student name:");
}

function getMarks() {
    let mark1 = Number(prompt("Enter marks for subject 1:"));
    let mark2 = Number(prompt("Enter marks for subject 2:"));
    let mark3 = Number(prompt("Enter marks for subject 3:"));

    return [mark1, mark2, mark3];
}

function calculateTotal(mark1, mark2, mark3) {
    return mark1 + mark2 + mark3;
}

function calculatePercentage(total) {
    return (total / 300) * 100;
}

function calculateGrade(percentage) {
    if (percentage >= 90) {
        return "A+";
    } else if (percentage >= 80) {
        return "A";
    } else if (percentage >= 70) {
        return "B";
    } else if (percentage >= 60) {
        return "C";
    } else if (percentage >= 50) {
        return "D";
    } else {
        return "F";
    }
}

function checkResult(marks) {
    if (marks[0] >= 40 && marks[1] >= 40 && marks[2] >= 40) {
        return "PASS";
    } else {
        return "FAIL";
    }
}

function displayResult(name, marks, total, percentage, grade, result) {
    console.log("Student Name:", name);
    console.log("Subject 1:", marks[0]);
    console.log("Subject 2:", marks[1]);
    console.log("Subject 3:", marks[2]);
    console.log("Total Marks:", total);
    console.log("Percentage:", percentage.toFixed(2) + "%");
    console.log("Grade:", grade);
    console.log("Result:", result);
}

// Main program
let studentName = getStudentName();
let subjectMarks = getMarks();
let totalMarks = calculateTotal(
    subjectMarks[0], subjectMarks[1], subjectMarks[2]
);
let percentage = calculatePercentage(totalMarks);
let grade = calculateGrade(percentage);
let result = checkResult(subjectMarks);

displayResult(
    studentName, subjectMarks, totalMarks,
    percentage, grade, result
);
