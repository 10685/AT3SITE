// Find the contact form and the paragraph where the message will appear
const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

// Run this code when the Submit button is clicked
form.addEventListener("submit", function (event) {
	// Stop the browser from sending the form (nothing is collected)
	event.preventDefault();

	// Show a message to the user instead
	message.textContent = "Thanks! This is a demo form, so nothing has been sent or stored.";

	// Clear the form fields
	form.reset();
});
