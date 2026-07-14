let studentName = "Menna";
let attendancePercentage = 85;
let midtermScore = 78;
let finalExamScore = 92;
let assignmentScore = 88;
let tuitionPaymentStatus = "Paid";
let grade;
let status;
let totalScore = (midtermScore + finalExamScore + assignmentScore) / 3;

if (attendancePercentage < 75) {
    console.log("Failed due to low attendance");
    } else{
        console.log("Attendance is satisfactory");
    };

if (tuitionPaymentStatus !== "Paid") {
    console.log("Cannot view results");
} else {
    console.log("Tuition payment is complete. You can view your results.");
};


if (totalScore >= 90) {
    grade = "A";
}
else if (totalScore >= 80) {
    grade = "B";
}
else if (totalScore >= 70) {
    grade = "C";
}
 else {
    grade = "F";
};

if (attendancePercentage < 75 || tuitionPaymentStatus !== "Paid") {
    status = "Failed";
} else {
    status = "Passed";
}

console.log("Student Name: " + studentName);
console.log("Grade: " + grade);
console.log("Total Score: " + totalScore);
console.log("Status: " + status);
console.log("Tuition Payment Status: " + tuitionPaymentStatus);