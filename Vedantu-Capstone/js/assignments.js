// VEDANTU ASSIGNMENT MANAGEMENT SYSTEM

const assignments = [
    { name: "Algebra Practice Worksheet", status: "Pending" },
    { name: "Physics Worksheet", status: "Pending" },
    { name: "Programming Fundamentals", status: "Pending" }
];

let selectedIndex = null;

const savedSubmissions = JSON.parse(
    localStorage.getItem("vedantuSubmittedAssignments") || "[]"
);

// Restore previously submitted assignments
assignments.forEach(assignment => {
    const previousSubmission = savedSubmissions.find(
        item => item.name === assignment.name
    );

    if (previousSubmission) {
        assignment.status = "Submitted";
    }
});

function openSubmission(index) {
    selectedIndex = index;

    document.getElementById("selected-assignment").textContent =
        assignments[index].name;

    document.getElementById("submission-modal").style.display = "flex";
}

function closeSubmission() {
    document.getElementById("submission-modal").style.display = "none";
}

function updateSummary() {
    const submitted = assignments.filter(
        item => item.status === "Submitted"
    ).length;

    const pending = assignments.length - submitted;

    document.getElementById("total-count").textContent = assignments.length;
    document.getElementById("pending-count").textContent = pending;
    document.getElementById("submitted-count").textContent = submitted;
}

function updateAssignmentCards() {
    const cards = document.querySelectorAll(".assignment-card");

    assignments.forEach((assignment, index) => {
        const card = cards[index];
        if (!card) return;

        const status = card.querySelector(".status");
        const button = card.querySelector("button");

        if (assignment.status === "Submitted") {
            if (status) {
                status.textContent = "Submitted";
                status.className = "status submitted";
            }

            if (button) {
                button.textContent = "Submitted";
                button.disabled = true;
            }
        }
    });
}

function saveSubmission(assignmentName, studentName, fileName) {
    const submissions = JSON.parse(
        localStorage.getItem("vedantuSubmittedAssignments") || "[]"
    );

    const submission = {
        name: assignmentName,
        student: studentName,
        file: fileName,
        date: new Date().toLocaleDateString(),
        status: "Submitted"
    };

    const existingIndex = submissions.findIndex(
        item => item.name === assignmentName
    );

    if (existingIndex >= 0) {
        submissions[existingIndex] = submission;
    } else {
        submissions.push(submission);
    }

    localStorage.setItem(
        "vedantuSubmittedAssignments",
        JSON.stringify(submissions)
    );
}

document.getElementById("assignment-form").addEventListener(
    "submit",
    function(event) {
        event.preventDefault();

        if (selectedIndex === null) return;

        const studentName =
            document.getElementById("student-name").value.trim();

        const file =
            document.getElementById("assignment-file").files[0];

        if (!studentName || !file) {
            alert("Please enter your name and select a file.");
            return;
        }

        const allowedTypes = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            "text/plain"
        ];

        if (!allowedTypes.includes(file.type)) {
            alert("Please upload a PDF, DOC, DOCX or TXT file.");
            return;
        }

        assignments[selectedIndex].status = "Submitted";

        saveSubmission(
            assignments[selectedIndex].name,
            studentName,
            file.name
        );

        updateAssignmentCards();
        updateSummary();

        alert(
            "Assignment submitted successfully!\n\n" +
            "Student: " + studentName +
            "\nAssignment: " + assignments[selectedIndex].name +
            "\nFile: " + file.name
        );

        closeSubmission();
        document.getElementById("assignment-form").reset();
        selectedIndex = null;
    }
);

// Initialize the page
updateAssignmentCards();
updateSummary();