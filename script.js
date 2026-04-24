// This file has small interactions for the portfolio website.

var contactForm = document.getElementById("contactForm");
var formMessage = document.getElementById("formMessage");
var topButton = document.getElementById("topButton");

if (contactForm) {
    contactForm.addEventListener("submit", checkForm);
}

function checkForm(event) {
    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();

    if (name === "") {
        alert("Please enter your name.");
    } else if (email === "" || email.includes("@") === false) {
        alert("Please enter a valid email address with @.");
    } else if (message === "") {
        alert("Please enter your message.");
    } else {
        saveContactData(name, email, message);
        formMessage.textContent = "Message sent successfully";
        formMessage.className = "success";
        alert("Data saved successfully");
        contactForm.reset();
    }
}

function saveContactData(name, email, message) {
    var formData = {
        name: name,
        email: email,
        message: message
    };

    var oldData = localStorage.getItem("contactData");
    var contactArray = [];

    if (oldData) {
        contactArray = JSON.parse(oldData);
    }

    contactArray.push(formData);
    localStorage.setItem("contactData", JSON.stringify(contactArray));
    console.log("contactData:", contactArray);
}

if (topButton) {
    // Show the top button after the user scrolls down.
    window.addEventListener("scroll", function() {
        if (window.scrollY > 200) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }
    });

    topButton.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
