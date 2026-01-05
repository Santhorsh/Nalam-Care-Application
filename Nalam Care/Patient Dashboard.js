// Sidebar Toggle
const sidebar = document.getElementById("sidebar");
const toggleBtn = document.querySelector(".sidebar-toggle"); // you need a button with class sidebar-toggle in HTML

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("show");
  });
}

// Search Function
document.getElementById("search-btn").addEventListener("click", () => {
  const id = document.getElementById("search-id").value.trim();
  if (id) {
    window.location.href = `SearchResults.html?id=${id}`;
  } else {
    alert("Please enter an ID to search.");
  }
});

// Card Actions
document.getElementById("add-patient-card").addEventListener("click", () => {
  window.location.href = "Add Patient.html";
});

document.getElementById("send-mail-card").addEventListener("click", () => {
  window.location.href = "Patient send mail.html";
});
