
const materials = [
    {
        title: "HTML Complete Notes",
        category: "HTML",
        description: "Introduction to HTML, elements, tags and attributes.",
        icon: "📘",
        file: "html-notes.txt"
    },
    {
        title: "CSS Complete Notes",
        category: "CSS",
        description: "CSS selectors, colors, layouts and styling concepts.",
        icon: "🎨",
        file: "css-notes.txt"
    },
    {
        title: "JavaScript Basics",
        category: "JavaScript",
        description: "Variables, functions, conditions and loops.",
        icon: "💻",
        file: "javascript-notes.txt"
    },
    {
        title: "HTML Practice Questions",
        category: "HTML",
        description: "Practice questions to improve your HTML skills.",
        icon: "📝",
        file: "html-practice.txt"
    },
    {
        title: "CSS Flexbox Guide",
        category: "CSS",
        description: "Learn Flexbox properties with simple examples.",
        icon: "📗",
        file: "flexbox-guide.txt"
    },
    {
        title: "Mathematics Practice",
        category: "Mathematics",
        description: "Practice basic mathematics questions and formulas.",
        icon: "📐",
        file: "math-practice.txt"
    }
];

function displayMaterials(items) {
    const grid = document.getElementById("materialsGrid");

    grid.innerHTML = "";

    if (items.length === 0) {
        grid.innerHTML =
            '<div class="no-results">No study materials found.</div>';
        return;
    }

    items.forEach(material => {
        const card = document.createElement("div");

        card.className = "material-card";

        card.innerHTML = `
            <div class="material-icon">${material.icon}</div>
            <span class="category">${material.category}</span>
            <h3>${material.title}</h3>
            <p>${material.description}</p>
            <a class="download-btn"
               href="materials/${material.file}"
               download>
               Download Notes ↓
            </a>
        `;

        grid.appendChild(card);
    });
}

function filterMaterials() {
    const searchText =
        document.getElementById("searchInput").value.toLowerCase();

    const category =
        document.getElementById("categoryFilter").value;

    const filtered = materials.filter(material => {
        const matchesSearch =
            material.title.toLowerCase().includes(searchText) ||
            material.description.toLowerCase().includes(searchText);

        const matchesCategory =
            category === "All" || material.category === category;

        return matchesSearch && matchesCategory;
    });

    displayMaterials(filtered);
}

displayMaterials(materials);
