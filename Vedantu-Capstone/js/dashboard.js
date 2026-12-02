const dashboardCourses = [
    { name: "HTML & CSS", progress: "htmlProgress", text: "htmlProgressText", badge: "htmlBadge" },
    { name: "JavaScript", progress: "jsProgress", text: "jsProgressText", badge: "jsBadge" },
    { name: "Python Programming", progress: "pythonProgress", text: "pythonProgressText", badge: "pythonBadge" },
    { name: "Mathematics", progress: "mathProgress", text: "mathProgressText", badge: "mathBadge" }
];

function readDashboardArray(key) {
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

function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

function createDashboardElement(tagName, className, text) {
    const element = document.createElement(tagName);

    if (className) {
        element.className = className;
    }

    if (text) {
        element.textContent = text;
    }

    return element;
}

function renderCourseProgress(courses) {
    const preview = document.getElementById("courseProgressPreview");

    if (!preview) {
        return;
    }

    courses.forEach(function (course) {
        const item = createDashboardElement("div", "course-progress-item");
        const heading = createDashboardElement("div", "course-progress-heading");
        const name = createDashboardElement("strong", "", course.name);
        const percent = createDashboardElement("span", "", `${course.percentage}%`);
        const track = createDashboardElement("div", "mini-progress-track");
        const fill = createDashboardElement("div", "mini-progress-fill");
        const completed = createDashboardElement(
            "small",
            "",
            `${course.completedCount} of 5 lessons completed`
        );

        fill.style.width = `${course.percentage}%`;
        track.setAttribute("role", "progressbar");
        track.setAttribute("aria-label", `${course.name} progress`);
        track.setAttribute("aria-valuemin", "0");
        track.setAttribute("aria-valuemax", "100");
        track.setAttribute("aria-valuenow", String(course.percentage));
        heading.append(name, percent);
        track.appendChild(fill);
        item.append(heading, track, completed);
        preview.appendChild(item);
    });
}

function renderQuizSummary(quizzes) {
    const validScores = quizzes
        .map(function (quiz) {
            return Number(quiz.score);
        })
        .filter(function (score) {
            return Number.isFinite(score) && score >= 0 && score <= 100;
        });

    const average = validScores.length
        ? Math.round(validScores.reduce((total, score) => total + score, 0) / validScores.length)
        : 0;
    const best = validScores.length ? `${Math.max(...validScores)}%` : "—";

    setText("dashboardQuizAttempts", quizzes.length);
    setText("dashboardQuizAverage", `${average}%`);
    setText("dashboardQuizBest", best);

    const history = document.getElementById("dashboardQuizHistory");

    if (!history) {
        return;
    }

    const latestQuizzes = quizzes.slice(-3).reverse();

    if (!latestQuizzes.length) {
        return;
    }

    history.replaceChildren();

    latestQuizzes.forEach(function (quiz) {
        const row = createDashboardElement("div", "quiz-history-item");
        const details = createDashboardElement("div", "quiz-history-details");
        const title = createDashboardElement("strong", "", quiz.quizName || "HTML & CSS Quiz");
        const date = createDashboardElement("small", "", quiz.date || "Date not recorded");
        const score = Number(quiz.score);
        const result = createDashboardElement(
            "span",
            "quiz-score",
            Number.isFinite(score) ? `${score}%` : "—"
        );

        details.append(title, date);
        row.append(details, result);
        history.appendChild(row);
    });
}

function renderCertificateSummary(courses) {
    const container = document.getElementById("dashboardCertificates");

    if (!container) {
        return;
    }

    const earned = courses.filter(function (course) {
        return course.completedCount >= 5;
    });

    if (!earned.length) {
        return;
    }

    container.replaceChildren();

    earned.forEach(function (course) {
        const item = createDashboardElement("a", "certificate-preview-item");
        item.href = `certificate.html?course=${encodeURIComponent(course.name)}`;
        const icon = createDashboardElement("span", "certificate-preview-icon", "🏆");
        const details = createDashboardElement("span", "certificate-preview-details");
        const name = createDashboardElement("strong", "", course.name);
        const status = createDashboardElement("small", "", "Certificate earned");

        details.append(name, status);
        item.append(icon, details);
        container.appendChild(item);
    });
}

function renderRecentActivities(courses, assignments, quizzes) {
    const container = document.getElementById("recentActivities");

    if (!container) {
        return;
    }

    const activities = [];

    courses.forEach(function (course) {
        if (course.completedCount) {
            activities.push({
                icon: "📚",
                title: "Course progress updated",
                description: `${course.name}: ${course.completedCount} lessons completed`,
                date: ""
            });
        }
    });

    assignments.forEach(function (assignment) {
        activities.push({
            icon: "📝",
            title: "Assignment submitted",
            description: assignment.name || "Assignment",
            date: assignment.date || ""
        });
    });

    quizzes.forEach(function (quiz) {
        activities.push({
            icon: "❓",
            title: "Quiz completed",
            description: `${quiz.quizName || "HTML & CSS Quiz"} · ${quiz.score}%`,
            date: quiz.date || ""
        });
    });

    const latestActivities = activities.slice(-8).reverse();

    if (!latestActivities.length) {
        return;
    }

    container.replaceChildren();

    latestActivities.forEach(function (activity) {
        const item = createDashboardElement("div", "activity-item");
        const icon = createDashboardElement("div", "activity-icon", activity.icon);
        const details = createDashboardElement("div", "activity-details");
        const title = createDashboardElement("h4", "", activity.title);
        const description = createDashboardElement("p", "", activity.description);

        details.append(title, description);

        if (activity.date) {
            details.appendChild(createDashboardElement("small", "", activity.date));
        }

        item.append(icon, details);
        container.appendChild(item);
    });
}

function renderDashboard() {
    const profileValue = localStorage.getItem("vedantuStudentProfile");
    let profile = {};

    if (profileValue) {
        try {
            const parsedProfile = JSON.parse(profileValue);

            if (parsedProfile && typeof parsedProfile === "object") {
                profile = parsedProfile;
            }
        } catch (error) {
            console.error('Unable to read local storage key "vedantuStudentProfile".', error);
        }
    }

    const studentName = typeof profile.name === "string" && profile.name.trim()
        ? profile.name.trim()
        : "Student";

    setText("welcomeStudentName", studentName);
    setText("sidebarStudentName", studentName);
    setText("topStudentName", studentName);

    let totalCompletedLessons = 0;

    dashboardCourses.forEach(function (course) {
        const completedLessons = readDashboardArray(
            `vedantuCompletedLessons_${course.name}`
        );
        const completedCount = Math.min(completedLessons.length, 5);
        const percentage = Math.round((completedCount / 5) * 100);
        const progress = document.getElementById(course.progress);
        const badge = document.getElementById(course.badge);

        totalCompletedLessons += completedCount;
        course.completedCount = completedCount;
        course.percentage = percentage;

        if (progress) {
            progress.style.width = `${percentage}%`;
            progress.setAttribute("aria-valuenow", String(percentage));
        }

        setText(course.text, `${percentage}%`);

        if (badge) {
            badge.hidden = completedCount < 5;
        }
    });

    const assignments = readDashboardArray("vedantuSubmittedAssignments");
    const quizzes = readDashboardArray("vedantuQuizResults");
    const totalPossibleLessons = dashboardCourses.length * 5;
    const overallPercentage = Math.round(
        (totalCompletedLessons / totalPossibleLessons) * 100
    );

    setText("assignmentCount", assignments.length);
    setText("overviewAssignments", assignments.length);
    setText("quizCount", quizzes.length);
    setText("completedLessons", totalCompletedLessons);
    setText("overallProgress", `${overallPercentage}%`);
    setText("averageQuizScore", `${
        quizzes.length
            ? Math.round(
                quizzes.reduce((sum, quiz) => sum + (Number(quiz.score) || 0), 0) /
                quizzes.length
            )
            : 0
    }%`);

    const overallProgressBar = document.getElementById("overallProgressBar");

    if (overallProgressBar) {
        overallProgressBar.style.width = `${overallPercentage}%`;
    }

    const notifications = readDashboardArray("vedantuNotifications");
    const unreadCount = notifications.filter(function (notification) {
        return notification && notification.read === false;
    }).length;
    const notificationBadge = document.getElementById("notificationBadge");

    if (notificationBadge) {
        notificationBadge.textContent = String(unreadCount);
        notificationBadge.hidden = unreadCount === 0;
    }

    renderCourseProgress(dashboardCourses);
    renderQuizSummary(quizzes);
    renderCertificateSummary(dashboardCourses);
    renderRecentActivities(dashboardCourses, assignments, quizzes);
}

function logout() {
    if (confirm("Are you sure you want to logout?")) {
        window.location.href = "index.html";
    }
}

function continueCourse(courseName) {
    window.location.href = "course.html?course=" + encodeURIComponent(courseName);
}

function joinClass(className) {
    alert(
        "You are ready to join: " + className +
        "\n\nLive class demo is coming soon!"
    );
}

function openAssignment() {
    window.location.href = "assignments.html";
}

function startQuiz() {
    window.location.href = "quiz.html";
}

function openMaterial() {
    window.location.href = "study-materials.html";
}

function searchDashboard() {
    const searchInput = document.getElementById("dashboardSearch");
    const searchValue = searchInput.value.trim().toLowerCase();

    if (!searchValue) {
        alert("Please enter something to search.");
        return;
    }

    const pages = [
        { name: "html", url: "course.html?course=HTML%20%26%20CSS" },
        { name: "css", url: "course.html?course=HTML%20%26%20CSS" },
        { name: "javascript", url: "course.html?course=JavaScript" },
        { name: "python", url: "course.html?course=Python%20Programming" },
        { name: "mathematics", url: "course.html?course=Mathematics" },
        { name: "assignment", url: "assignments.html" },
        { name: "quiz", url: "quiz.html" },
        { name: "study material", url: "study-materials.html" },
        { name: "performance", url: "performance.html" },
        { name: "progress report", url: "progress-report.html" },
        { name: "certificate", url: "certificate.html" },
        { name: "notification", url: "notifications.html" },
        { name: "profile", url: "profile.html" },
        { name: "live class", url: "live-classes.html" }
    ];

    const result = pages.find(function (page) {
        return page.name.includes(searchValue);
    });

    if (result) {
        window.location.href = result.url;
    } else {
        alert("No matching page found. Try another keyword.");
    }
}

document.addEventListener("DOMContentLoaded", renderDashboard);
