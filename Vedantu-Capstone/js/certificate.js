const certificateCourses = [
    "HTML & CSS",
    "JavaScript",
    "Python Programming",
    "Mathematics"
];

function readCertificateArray(key) {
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

function getStudentName() {
    const storedProfile = localStorage.getItem("vedantuStudentProfile");

    if (!storedProfile) {
        return "Student";
    }

    try {
        const profile = JSON.parse(storedProfile);

        if (profile && typeof profile.name === "string" && profile.name.trim()) {
            return profile.name.trim();
        }
    } catch (error) {
        console.error('Unable to read local storage key "vedantuStudentProfile".', error);
    }

    return "Student";
}

function renderCertificatePage() {
    const courseData = certificateCourses.map(function (name) {
        const completedLessons = readCertificateArray(
            `vedantuCompletedLessons_${name}`
        );

        return {
            name: name,
            completedCount: Math.min(completedLessons.length, 5),
            percentage: Math.round(
                (Math.min(completedLessons.length, 5) / 5) * 100
            )
        };
    });
    const earnedCourses = courseData.filter(course => course.completedCount === 5);
    const inProgressCourses = courseData.filter(course => course.completedCount < 5);

    document.getElementById("earned-count").textContent = String(earnedCourses.length);
    document.getElementById("in-progress-count").textContent =
        String(inProgressCourses.length);

    const certificateList = document.getElementById("certificate-list");
    const emptyState = document.getElementById("certificate-empty");
    certificateList.replaceChildren();
    emptyState.hidden = earnedCourses.length > 0;

    earnedCourses.forEach(function (course) {
        const button = document.createElement("button");
        const icon = document.createElement("span");
        const details = document.createElement("span");
        const title = document.createElement("strong");
        const description = document.createElement("small");
        const arrow = document.createElement("span");

        button.type = "button";
        button.className = "certificate-list-item";
        icon.className = "list-icon";
        icon.textContent = "🏆";
        details.className = "list-details";
        title.textContent = course.name;
        description.textContent = "Course completed";
        arrow.className = "open-indicator";
        arrow.textContent = "→";
        details.append(title, description);
        button.append(icon, details, arrow);
        button.addEventListener("click", function () {
            showCertificate(course.name);
        });
        certificateList.appendChild(button);
    });

    const progressList = document.getElementById("course-progress-list");
    progressList.replaceChildren();

    courseData.forEach(function (course) {
        const item = document.createElement("div");
        const label = document.createElement("div");
        const name = document.createElement("strong");
        const percentage = document.createElement("span");
        const track = document.createElement("div");
        const fill = document.createElement("div");
        const completed = document.createElement("small");

        item.className = "course-progress-item";
        label.className = "course-progress-label";
        name.textContent = course.name;
        percentage.textContent = `${course.percentage}%`;
        track.className = "progress-track";
        track.setAttribute("role", "progressbar");
        track.setAttribute("aria-label", `${course.name} progress`);
        track.setAttribute("aria-valuemin", "0");
        track.setAttribute("aria-valuemax", "100");
        track.setAttribute("aria-valuenow", String(course.percentage));
        fill.className = "progress-fill";
        fill.style.width = `${course.percentage}%`;
        completed.textContent = `${course.completedCount} of 5 lessons completed`;
        label.append(name, percentage);
        track.appendChild(fill);
        item.append(label, track, completed);
        progressList.appendChild(item);
    });

    const requestedCourse = new URLSearchParams(window.location.search).get("course");

    if (requestedCourse && earnedCourses.some(course => course.name === requestedCourse)) {
        showCertificate(requestedCourse);
    }
}

function showCertificate(courseName) {
    document.getElementById("certificate-recipient").textContent = getStudentName();
    document.getElementById("certificate-course").textContent = courseName;
    document.getElementById("certificate-date").textContent =
        new Date().toLocaleDateString(undefined, {
            year: "numeric",
            month: "long",
            day: "numeric"
        });

    const preview = document.getElementById("certificate-preview");
    preview.hidden = false;
    preview.scrollIntoView({ behavior: "smooth", block: "center" });
}

document.addEventListener("DOMContentLoaded", renderCertificatePage);
