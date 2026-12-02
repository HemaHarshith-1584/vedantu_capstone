
// VEDANTU CAPSTONE PROJECT
// JavaScript Functionality

// LOGIN FUNCTION
function showLogin() {
    const email = prompt("Enter your email address:");

    if (email === null) return;

    if (email.trim() === "") {
        alert("Please enter your email address.");
        return;
    }

    const password = prompt("Enter your password:");

    if (password === null) return;

    if (password.trim() === "") {
        alert("Please enter your password.");
        return;
    }

    alert("Login successful! Welcome to Vedantu.");
    window.location.href = "dashboard.html";
}


// SIGNUP FUNCTION
function showSignup() {
    const name = prompt("Enter your full name:");

    if (name === null) return;

    if (name.trim() === "") {
        alert("Please enter your name.");
        return;
    }

    const email = prompt("Enter your email address:");

    if (email === null) return;

    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address.");
        return;
    }

    const password = prompt("Create your password:");

    if (password === null) return;

    if (password.length < 6) {
        alert("Password must contain at least 6 characters.");
        return;
    }

    alert("Account created successfully! Welcome " + name + "!");
    window.location.href = "dashboard.html";
}


// COURSE EXPLORATION FUNCTION
function openCourse(courseName) {
    alert(
        "Welcome to " + courseName + " course!\n\n" +
        "Course details will be available in your student dashboard."
    );
}


// WELCOME MESSAGE
console.log("Vedantu Learning Platform Loaded Successfully!");
