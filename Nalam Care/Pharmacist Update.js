// Pharmacist Update.js
document.addEventListener("DOMContentLoaded", () => {
    // Update button
    const updateBtn = document.getElementById("updateBtn");
    updateBtn.addEventListener("click", () => {
        alert("Pharmacist profile updated successfully!");
    });

    // Delete button with custom popup
    const deleteBtn = document.getElementById("deleteBtn");
    deleteBtn.addEventListener("click", () => {
        const popup = createDeletePopup();
        document.body.appendChild(popup.overlay);
    });

    // Back button
    const backBtn = document.getElementById("backBtn");
    backBtn.addEventListener("click", () => {
        window.history.back();
    });
});

// Function to create custom delete popup
function createDeletePopup() {
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.background = "rgba(0,0,0,0.5)";
    overlay.style.display = "flex";
    overlay.style.justifyContent = "center";
    overlay.style.alignItems = "center";
    overlay.style.zIndex = "999";

    const popupBox = document.createElement("div");
    popupBox.style.background = "#fff";
    popupBox.style.padding = "20px";
    popupBox.style.borderRadius = "10px";
    popupBox.style.width = "320px";
    popupBox.style.textAlign = "center";
    popupBox.style.boxShadow = "0 0 10px rgba(0,0,0,0.3)";

    const message = document.createElement("p");
    message.textContent = "Are you sure you want to delete this pharmacist profile?";
    message.style.marginBottom = "20px";

    const btnRow = document.createElement("div");
    btnRow.style.display = "flex";
    btnRow.style.justifyContent = "space-around";

    const yesBtn = document.createElement("button");
    yesBtn.textContent = "Yes, Delete";
    yesBtn.style.background = "#e74c3c";
    yesBtn.style.color = "#fff";
    yesBtn.style.border = "none";
    yesBtn.style.padding = "8px 12px";
    yesBtn.style.borderRadius = "5px";
    yesBtn.style.cursor = "pointer";
    yesBtn.addEventListener("click", () => {
        alert("Pharmacist profile deleted successfully!");
        overlay.remove();
        // Redirect after deletion
        window.location.href = "Pharmacist DashBoard.html";
    });

    const cancelBtn = document.createElement("button");
    cancelBtn.textContent = "Cancel";
    cancelBtn.style.background = "#95a5a6";
    cancelBtn.style.color = "#fff";
    cancelBtn.style.border = "none";
    cancelBtn.style.padding = "8px 12px";
    cancelBtn.style.borderRadius = "5px";
    cancelBtn.style.cursor = "pointer";
    cancelBtn.addEventListener("click", () => {
        overlay.remove();
    });

    btnRow.appendChild(yesBtn);
    btnRow.appendChild(cancelBtn);

    popupBox.appendChild(message);
    popupBox.appendChild(btnRow);
    overlay.appendChild(popupBox);

    return { overlay };
}
