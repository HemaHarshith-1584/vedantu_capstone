
const defaultProfile = {
    name: "Hema Harshith",
    email: "student@example.com",
    phone: "",
    course: "Web Development"
};

function getProfile() {
    try {
        const saved = localStorage.getItem("vedantuStudentProfile");
        return saved ? { ...defaultProfile, ...JSON.parse(saved) } : defaultProfile;
    } catch {
        return defaultProfile;
    }
}

function displayProfile() {
    const profile = getProfile();

    document.getElementById("displayName").textContent = profile.name;
    document.getElementById("nameValue").textContent = profile.name;
    document.getElementById("emailValue").textContent = profile.email;
    document.getElementById("phoneValue").textContent = profile.phone || "Not provided";
    document.getElementById("courseValue").textContent = profile.course;
    document.getElementById("avatar").textContent =
        profile.name.trim().charAt(0).toUpperCase() || "H";
}

function openEditForm() {
    const profile = getProfile();

    document.getElementById("fullName").value = profile.name;
    document.getElementById("email").value = profile.email;
    document.getElementById("phone").value = profile.phone;
    document.getElementById("course").value = profile.course;

    document.getElementById("editModal").style.display = "flex";
}

function closeEditForm() {
    document.getElementById("editModal").style.display = "none";
}

document.getElementById("profileForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const updatedProfile = {
        name: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        course: document.getElementById("course").value
    };

    if (!updatedProfile.name || !updatedProfile.email) {
        alert("Please enter your name and email.");
        return;
    }

    localStorage.setItem(
        "vedantuStudentProfile",
        JSON.stringify(updatedProfile)
    );

    displayProfile();
    closeEditForm();

    alert("Profile updated successfully!");
});

window.addEventListener("click", function(event) {
    const modal = document.getElementById("editModal");

    if (event.target === modal) {
        closeEditForm();
    }
});

displayProfile();
