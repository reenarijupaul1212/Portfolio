
// Display a welcome message
console.log("Welcome to my portfolio!");

// Highlight navigation when clicking
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigating to:", link.textContent);
    });
});
