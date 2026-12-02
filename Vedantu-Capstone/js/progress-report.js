const reportCourses = [
    "HTML & CSS",
    "JavaScript",
    "Python Programming",
    "Mathematics"
];

function readReportArray(key) {
    const storedValue = localStorage.getItem(key);

    if (!storedValue) {
        return [];
    }

    try {
        const value = JSON.parse(storedValue);

        if (Array.isArray(value)) {
            return value;
        }

        console.error(`Expected an array in local storage key "${key}".`);
    } catch (error) {
        console.error(`Unable to read local storage key "${key}".`, error);
    }

    return [];
}

function renderCourseReport(courseStats) {
    const container = document.getElementById("report-courses");

    courseStats.forEach(function (course) {
        const row = document.createElement("div");
        const heading = document.createElement("div");
        const name = document.createElement("strong");
        const percent = document.createElement("span");
        const track = document.createElement("div");
        const fill = document.createElement("div");
        const completed = document.createElement("small");

        row.className = "course-report-row";
        heading.className = "row-heading";
        name.textContent = course.name;
        percent.textContent = `${course.percentage}%`;
        track.className = "progress-track";
        track.setAttribute("role", "progressbar");
        track.setAttribute("aria-label", `${course.name} progress`);
        track.setAttribute("aria-valuemin", "0");
        track.setAttribute("aria-valuemax", "100");
        track.setAttribute("aria-valuenow", String(course.percentage));
        fill.className = "progress-fill";
        fill.style.width = `${course.percentage}%`;
        completed.textContent = `${course.completedCount} of 5 lessons completed`;
        heading.append(name, percent);
        track.appendChild(fill);
        row.append(heading, track, completed);
        container.appendChild(row);
    });
}

function renderQuizReport(quizzes) {
    const container = document.getElementById("report-quizzes");
    const emptyState = document.getElementById("quiz-empty");
    const latestQuizzes = quizzes.slice(-10).reverse();

    emptyState.hidden = latestQuizzes.length > 0;
    container.replaceChildren();

    latestQuizzes.forEach(function (quiz, index) {
        const row = document.createElement("div");
        const details = document.createElement("div");
        const name = document.createElement("strong");
        const date = document.createElement("small");
        const score = document.createElement("span");
        const parsedScore = Number(quiz.score);

        row.className = "quiz-report-row";
        details.className = "quiz-report-details";
        name.textContent = quiz.quizName || `Quiz attempt ${quizzes.length - index}`;
        date.textContent = quiz.date || "Date not recorded";
        score.className = "quiz-report-score";
        score.textContent = Number.isFinite(parsedScore)
            ? `${Math.max(0, Math.min(100, parsedScore))}%`
            : "—";
        details.append(name, date);
        row.append(details, score);
        container.appendChild(row);
    });
}

function renderProgressReport() {
    const courseStats = reportCourses.map(function (name) {
        const completedLessons = readReportArray(
            `vedantuCompletedLessons_${name}`
        );
        const completedCount = Math.min(completedLessons.length, 5);

        return {
            name: name,
            completedCount: completedCount,
            percentage: Math.round((completedCount / 5) * 100)
        };
    });
    const totalCompleted = courseStats.reduce(
        (total, course) => total + course.completedCount,
        0
    );
    const overallProgress = Math.round(
        (totalCompleted / (reportCourses.length * 5)) * 100
    );
    const quizzes = readReportArray("vedantuQuizResults");
    const validScores = quizzes
        .map(quiz => Number(quiz.score))
        .filter(score => Number.isFinite(score) && score >= 0 && score <= 100);
    const averageScore = validScores.length
        ? Math.round(validScores.reduce((total, score) => total + score, 0) / validScores.length)
        : 0;
    const assignments = readReportArray("vedantuSubmittedAssignments");

    document.getElementById("report-lessons").textContent =
        `${totalCompleted} / ${reportCourses.length * 5}`;
    document.getElementById("report-progress").textContent = `${overallProgress}%`;
    document.getElementById("report-quiz-average").textContent = `${averageScore}%`;
    document.getElementById("report-assignments").textContent =
        String(assignments.length);

    const profileValue = localStorage.getItem("vedantuStudentProfile");

    if (profileValue) {
        try {
            const profile = JSON.parse(profileValue);

            if (profile && typeof profile.name === "string" && profile.name.trim()) {
                document.getElementById("report-title").textContent =
                    `${profile.name.trim()}'s Progress Report`;
            }
        } catch (error) {
            console.error('Unable to read local storage key "vedantuStudentProfile".', error);
        }
    }

    renderCourseReport(courseStats);
    renderQuizReport(quizzes);
}

document.addEventListener("DOMContentLoaded", renderProgressReport);
