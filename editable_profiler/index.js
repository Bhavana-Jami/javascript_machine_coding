const input = document.querySelector("#role-input");
const editButton = document.querySelector("#edit-btn");
const saveButton = document.querySelector("#save-btn");
const bio = document.querySelector("#bio");
const themeButton = document.querySelector("#theme-toggle");
const profileCard = document.querySelector("#profile-card");

editButton.addEventListener("click", () => {
    input.removeAttribute("readonly");
});

saveButton.addEventListener("click", () => {
    const newBio = input.value;
    bio.innerText = newBio;
    input.setAttribute("readonly", "true");
});

themeButton.addEventListener("click", () => {
    profileCard.classList.toggle("new-theme");
});
