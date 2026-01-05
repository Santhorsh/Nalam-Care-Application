// Select buttons
const updateBtn = document.querySelector(".action-button.blue");
const deleteBtn = document.querySelector(".action-button.red");
const sendMailBtn = document.querySelector(".action-button.mail");
const backBtn = document.querySelector(".action-button.gray");

// Update button
updateBtn.addEventListener("click", function(e) {
    e.preventDefault(); // Prevent default link
    alert("Redirecting to update doctor profile.");
    window.location.href = "Doctor Update.html"; // Your update page
});

// Send Mail button
sendMailBtn.addEventListener("click", function(e) {
    e.preventDefault();
    alert("Opening mail page to send updates.");
    window.location.href = "Send mail.html"; // Your send mail page
});

// Delete button
deleteBtn.addEventListener("click", function(e) {
    e.preventDefault();
    const confirmDelete = confirm("Are you sure you want to delete this doctor's profile?");
    if (confirmDelete) {
        alert("Doctor profile deleted successfully!");
        window.location.href = "Doctor Dashboard.html"; // Redirect after deletion
    } else {
        alert("Deletion cancelled.");
    }
});

// Back button
backBtn.addEventListener("click", function(e) {
    e.preventDefault();
    alert("Going back to previous page.");
    window.history.back();
});
