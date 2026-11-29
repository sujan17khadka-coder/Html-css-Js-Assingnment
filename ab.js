let marks = [75, 45, 90, 32, 60];

// 1. Display all marks
console.log("Original marks:");
for (let i = 0; i < marks.length; i++) {
    console.log(marks[i]);
}

// 2. Add a new student's mark
marks.push(80);

// 3. Remove the last mark
marks.pop();

// 4. Calculate total
let total = 0;
for (let i = 0; i < marks.length; i++) {
    total += marks[i];
}

// 5. Calculate average
let average = total / marks.length;

// 6 and 7. Find highest and lowest marks
let highest = marks[0];
let lowest = marks[0];

for (let i = 1; i < marks.length; i++) {
    if (marks[i] > highest) {
        highest = marks[i];
    }
    if (marks[i] < lowest) {
        lowest = marks[i];
    }
}

// 8 and 9. Count and display passing students
let passCount = 0;
console.log("Passing marks:");

for (let i = 0; i < marks.length; i++) {
    if (marks[i] >= 40) {
        passCount++;
        console.log(marks[i]);
    }
}

console.log("Total:", total);
console.log("Average:", average);
console.log("Highest:", highest);
console.log("Lowest:", lowest);
console.log("Number of students passed:", passCount);

// 10. Display updated array
console.log("Updated marks:", marks);
