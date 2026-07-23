// Attempted Tasks: Task 1, Task 2, Task 3, Task 4, Task 5,
// Task 6, Task 7, Task 8, Task 9, Task 10

// ===========================
// Task 1: Welcome Message
// ===========================
console.log("Welcome to the Student Record System");


// ===========================
// Task 2: Declare and Update Variables
// ===========================
let systemName = "Student Record System";
let totalStudents = 50;

console.log("\nTask 2");
console.log("System Name:", systemName);
console.log("Total Students:", totalStudents);

totalStudents = 55;
console.log("Updated Total Students:", totalStudents);


// ===========================
// Task 3: Identify Datatypes
// ===========================
let studentName = "Rahul";
let marks = 85;
let isPresent = true;

console.log("\nTask 3");
console.log("Datatype of studentName:", typeof studentName);
console.log("Datatype of marks:", typeof marks);
console.log("Datatype of isPresent:", typeof isPresent);


// ===========================
// Task 4: Perform a Calculation
// ===========================
let student1 = 80;
let student2 = 90;
let student3 = 70;

let average = (student1 + student2 + student3) / 3;

console.log("\nTask 4");
console.log("Average Marks:", average);


// ===========================
// Task 5: Classify a Record
// ===========================
console.log("\nTask 5");

if (marks >= 40) {
    console.log("Student Passed");
} else {
    console.log("Student Failed");
}


// ===========================
// Task 6: Iterate Over Records
// ===========================
let students = [
    { name: "Rahul", marks: 85 },
    { name: "Priya", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Sneha", marks: 88 }
];

console.log("\nTask 6");
for (let student of students) {
    console.log("Name:", student.name, "| Marks:", student.marks);
}


// ===========================
// Task 7: Skip or Stop Early
// ===========================
console.log("\nTask 7");

for (let student of students) {
    if (student.marks < 80) {
        continue; // Skip students with marks less than 80
    }

    console.log(student.name, "-", student.marks);
}


// ===========================
// Task 8: Add & Find
// ===========================
console.log("\nTask 8");

students.push({ name: "Kiran", marks: 95 });

let highest = students[0];

for (let student of students) {
    if (student.marks > highest.marks) {
        highest = student;
    }
}

console.log("Student with Highest Marks:");
console.log(highest);


// ===========================
// Task 9: Remove & Sort
// ===========================
console.log("\nTask 9");

students.pop();

students.sort((a, b) => a.marks - b.marks);

console.log("Students Sorted by Marks:");
console.log(students);


// ===========================
// Task 10: Create and Print an Object
// ===========================
console.log("\nTask 10");

let student = {
    id: 101,
    name: "Rahul",
    age: 20,
    course: "BCA",
    marks: 85
};

console.log("ID:", student.id);
console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("Course:", student.course);
console.log("Marks:", student.marks);