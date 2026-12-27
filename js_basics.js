// Course information
const courseCode = "SEN211";
const level = 200;
const isCore = true;

// Student records
const students = [
    { id: 1, matricNo: "2024/1/90101SE", name: "Amina Bello", score: 78 },
    { id: 2, matricNo: "2024/1/90102SE", name: "Chinedu Okafor", score: 64 },
    { id: 3, matricNo: "2024/1/90103SE", name: "Ibrahim Musa", score: 48 },
    { id: 4, matricNo: "2024/1/90104SE", name: "Fatima Aliyu", score: 55 },
    { id: 5, matricNo: "2024/1/90105SE", name: "Daniel James", score: 85 }
];

// Function to calculate student grade
function computeGrade(score) {
    if (score >= 70) {
        return "A";
    } else if (score >= 60) {
        return "B";
    } else if (score >= 50) {
        return "C";
    } else if (score >= 45) {
        return "D";
    } else {
        return "F";
    }
}

// Function to calculate class result
function evaluateClass(records) {
    let total = 0;
    let gradedStudents = [];

    for (let i = 0; i < records.length; i++) {
        total += records[i].score;

        let grade = computeGrade(records[i].score);

        gradedStudents.push({
            ...records[i],
            grade: grade
        });
    }

    let averageScore = total / records.length;

    return {
        averageScore: averageScore,
        gradedStudents: gradedStudents
    };
}

// Display the result
let result = evaluateClass(students);

console.log("Course Code: " + courseCode);
console.log("Level: " + level);
console.log("Core Course: " + isCore);

console.log("\nSTUDENT GRADE REPORT");

for (let i = 0; i < result.gradedStudents.length; i++) {
    let student = result.gradedStudents[i];

    console.log(
        student.name + " | " +
        student.matricNo + " | " +
        student.score + " | " +
        student.grade
    );
}

console.log("\nClass Average: " + result.averageScore.toFixed(2));