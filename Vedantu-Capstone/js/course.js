
const urlParams = new URLSearchParams(window.location.search);

const selectedCourse =
    urlParams.get("course") || "HTML & CSS Masterclass";

document.getElementById("courseTitle").textContent = selectedCourse;
document.title = selectedCourse + " | Vedantu";

const courseLessons = [
    {
        title: "Introduction to HTML",
        duration: "12 minutes",
        description: "Understand HTML and how it creates the structure of web pages.",
        notes: "HTML stands for HyperText Markup Language. It uses elements and tags to structure headings, paragraphs, images and links."
    },
    {
        title: "HTML Elements and Tags",
        duration: "18 minutes",
        description: "Learn about HTML elements, opening tags, closing tags and attributes.",
        notes: "An HTML element usually contains an opening tag, content and a closing tag. Example: <h1>Hello</h1>."
    },
    {
        title: "Introduction to CSS",
        duration: "15 minutes",
        description: "Understand how CSS styles HTML web pages.",
        notes: "CSS stands for Cascading Style Sheets. It controls colors, fonts, spacing, layouts and the appearance of web pages."
    },
    {
        title: "CSS Selectors",
        duration: "20 minutes",
        description: "Learn element, class and ID selectors.",
        notes: "CSS selectors target HTML elements. Use a dot for class selectors and a hash for ID selectors."
    },
    {
        title: "Responsive Web Design",
        duration: "25 minutes",
        description: "Learn how to make websites work on mobile, tablet and desktop screens.",
        notes: "Responsive design uses flexible layouts, relative units and media queries to adapt pages to different screen sizes."
    }
];

let currentLesson = 0;

const storageKey =
    "vedantuCompletedLessons_" + selectedCourse;

let completedLessons = JSON.parse(
    localStorage.getItem(storageKey) || "[]"
);

function displayLessons() {
    const lessonContainer = document.getElementById("lessons");

    document.getElementById("lessonCount").textContent =
        courseLessons.length + " Lessons";

    lessonContainer.innerHTML = "";

    courseLessons.forEach((lesson, index) => {
        const isCompleted = completedLessons.includes(index);

        const item = document.createElement("div");

        item.className = "lesson-item";

        if (index === currentLesson) {
            item.classList.add("active");
        }

        item.innerHTML = `
            <strong>${isCompleted ? "✓ " : ""}${index + 1}. ${lesson.title}</strong>
            <span class="${isCompleted ? "completed" : ""}">
                ${isCompleted ? "Completed" : lesson.duration}
            </span>
        `;

        item.addEventListener("click", () => {
            currentLesson = index;
            showLesson();
        });

        lessonContainer.appendChild(item);
    });
}

function showLesson() {
    const lesson = courseLessons[currentLesson];

    document.getElementById("lessonTitle").textContent =
        lesson.title;

    document.getElementById("detailTitle").textContent =
        lesson.title;

    document.getElementById("lessonDescription").textContent =
        lesson.description;

    document.getElementById("lessonNotes").textContent =
        lesson.notes;

    const completeBtn = document.getElementById("completeBtn");

    if (completedLessons.includes(currentLesson)) {
        completeBtn.textContent = "✓ Lesson Completed";
        completeBtn.disabled = true;
        completeBtn.style.opacity = "0.7";
    } else {
        completeBtn.textContent = "Mark Lesson as Completed";
        completeBtn.disabled = false;
        completeBtn.style.opacity = "1";
    }

    displayLessons();
    updateProgress();
}

function completeLesson() {
    if (!completedLessons.includes(currentLesson)) {
        completedLessons.push(currentLesson);

        localStorage.setItem(
            storageKey,
            JSON.stringify(completedLessons)
        );

        showLesson();
    }
}

function updateProgress() {
    const percentage = Math.round(
        (completedLessons.length / courseLessons.length) * 100
    );

    document.getElementById("progressText").textContent =
        percentage + "% Completed";

    document.getElementById("progressBar").style.width =
        percentage + "%";
}

showLesson();
