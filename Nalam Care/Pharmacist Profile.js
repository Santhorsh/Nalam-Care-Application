document.addEventListener("DOMContentLoaded", () => {
    // Update Button
    document.getElementById("update-btn").addEventListener("click", () => {
        window.location.href = "Pharmacist Update.html";
    });

    // Send Mail Button
    document.getElementById("send-mail-btn").addEventListener("click", () => {
        window.location.href = " Pharmacist send mail.html";
    });

    // Delete Button
    document.getElementById("delete-btn").addEventListener("click", () => {
        const confirmDelete = confirm("Are you sure you want to delete this pharmacist's profile?");
        if (confirmDelete) {
            alert("Pharmacist profile deleted successfully!");
            window.location.href = "Pharmacist Dashboard.html";
        } else {
            alert("Deletion cancelled.");
        }
    });

    // Back Button
    document.getElementById("back-btn").addEventListener("click", () => {
        window.history.back();
    });
});
