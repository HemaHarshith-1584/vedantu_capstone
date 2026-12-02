
const courses = [
    "HTML & CSS",
    "JavaScript",
    "Python Programming",
    "Mathematics"
];

function getCompletedLessons() {
    let total = 0;

    courses.forEach(course => {
        const completed = JSON.parse(
            localStorage.getItem(
                "vedantuCompletedLessons_" + course
            ) || "[]"
        );

        total += completed.length;
    });

    return total;
}

function getQuizResults() {
    return JSON.parse(
        localStorage.getItem("vedantuQuizResults") || "[]"
    );
}

function getAssignmentCount() {
    return JSON.parse(
        localStorage.getItem("vedantuSubmittedAssignments") || "[]"
    ).length;
}

function renderPerformance() {
    const completed = getCompletedLessons();
    const totalLessons = courses.length * 5;

    const progress = Math.round(
        (completed / totalLessons) * 100
    );

    const quizzes = getQuizResults();

    const average = quizzes.length
        ? Math.round(
            quizzes.reduce(
                (sum, quiz) => sum + quiz.score, 0
            ) / quizzes.length
        )
        : 0;

    document.getElementById("completedLessons").textContent =
        completed;

    document.getElementById("quizCount").textContent =
        quizzes.length;

    document.getElementById("averageScore").textContent =
        average + "%";

    document.getElementById("overallProgress").textContent =
        progress + "%";

    document.getElementById("progressBar").style.width =
        progress + "%";

    document.getElementById("progressLabel").textContent =
        progress + "% Completed";

    renderCourses();
    renderQuizzes(quizzes);
    renderAssignments();
}

function renderCourses() {
    const container =
        document.getElementById("coursePerformance");

    container.innerHTML = "";

    courses.forEach(course => {
        const completed = JSON.parse(
            localStorage.getItem(
                "vedantuCompletedLessons_" + course
            ) || "[]"
        );

        const percentage = Math.round(
            (completed.length / 5) * 100
        );

        container.innerHTML += `
            <div class="performance-row">
                <div class="row-info">
                    <strong>${course}</strong>
                    <span>${percentage}%</span>
                </div>

                <div class="mini-track">
                    <div class="mini-fill"
                         style="width:${percentage}%"></div>
                </div>
            </div>
        `;
    });
}

function renderQuizzes(quizzes) {
    const container =
        document.getElementById("quizPerformance");

    if (!quizzes.length) {
        container.innerHTML =
            '<p class="empty-message">No quiz attempts recorded yet.</p>';
        return;
    }

    container.innerHTML = "";

    quizzes.forEach((quiz, index) => {
        container.innerHTML += `
            <div class="performance-row">
                <div class="row-info">
                    <strong>Quiz ${index + 1}</strong>
                    <span>${quiz.score}%</span>
                </div>

                <div class="mini-track">
                    <div class="mini-fill"
                         style="width:${quiz.score}%"></div>
                </div>

                <p class="empty-message">
                    Date: ${quiz.date}
                </p>
            </div>
        `;
    });
}

function renderAssignments() {
    const submitted = getAssignmentCount();

    document.getElementById("assignmentPerformance").innerHTML = `
        <div class="row-info">
            <strong>Submitted Assignments</strong>
            <span>${submitted}</span>
        </div>
    `;
}

renderPerformance();
