let students = ["Ram", "Sita", "Hari", "Gita",
                 "Shyam", "Nita", "Ravi", "Mina"];

let searchName = prompt("Enter a student name:");

if (students.includes(searchName)) {
    console.log("Student Found");
} else {
    console.log("Student Not Found");
}
