document.getElementById("themeBtn").addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});

document.getElementById("editJobBtn").addEventListener("click", function() {
    const jobTitle = document.getElementById("jobTitle");
    const newTitle = prompt("Enter new job title:");
    if (newTitle && newTitle.trim() !== "") {
        jobTitle.textContent = newTitle;
    }
});

document.getElementById("toggleSkillsBtn").addEventListener("click", function() {
    const skills = document.getElementById("skills");
    const btn = document.getElementById("toggleSkillsBtn");

    if (skills.style.display === "none") {
        skills.style.display = "block";
        btn.textContent = "Hide Skills";
    } else {
        skills.style.display = "none";
        btn.textContent = "Show Skills";
    }
});

const msgBox = document.getElementById("msgBox");
const counter = document.getElementById("counter");

msgBox.addEventListener("input", function() {
    counter.textContent = 200 - msgBox.value.length;
});

const form = document.querySelector(".message-form");

form.addEventListener("submit", function(event) {
    event.preventDefault(); 

    const name = document.getElementById("nameField").value;
    const email = document.getElementById("emailField").value;

    if (name === "" || email === "") {
        alert("Please fill in both Name and Email.");
    } else {
        alert("Message sent successfully!");
        form.reset();
        counter.textContent = 200; 
    }
});

const dateDisplay = document.getElementById("dateDisplay");
const today = new Date();
dateDisplay.textContent += " | Today is: " + today.toDateString();

const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour < 12) greeting.textContent = "Good Morning!";
else if (hour < 18) greeting.textContent = "Good Afternoon!";
else greeting.textContent = "Good Evening!";