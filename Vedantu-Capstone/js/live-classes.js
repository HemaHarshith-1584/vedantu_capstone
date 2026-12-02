
function joinClass(className) {
    const modal = document.getElementById("classModal");
    const title = document.getElementById("modalTitle");

    title.textContent = className;
    modal.style.display = "flex";
}

function closeModal() {
    document.getElementById("classModal").style.display = "none";
}

window.addEventListener("click", function(event) {
    const modal = document.getElementById("classModal");

    if (event.target === modal) {
        closeModal();
    }
});
