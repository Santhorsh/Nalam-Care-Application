// Sidebar Toggle
const sidebar = document.getElementById("sidebar");
const toggleBtn = document.querySelector(".sidebar-toggle");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("show");
});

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
document.getElementById("add-pharmacist-card").addEventListener("click", () => {
  window.location.href = "Add Pharmacist.html";
});

document.getElementById("send-mail-card").addEventListener("click", () => {
  window.location.href = "Pharmacist send mail.html";
});
