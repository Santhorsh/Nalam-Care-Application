// Sidebar nav active state
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
  item.addEventListener('click', () => {
    navItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});

// Button actions
document.getElementById('updateBtn').addEventListener('click', () => {
  alert('Patient data updated successfully!');
});

document.getElementById('deleteBtn').addEventListener('click', () => {
  const confirmDelete = confirm('Are you sure you want to delete this patient?');
  if (confirmDelete) {
    alert('Patient deleted successfully!');
    // Here you can add code to actually delete patient from DB
  }
});

document.getElementById('backBtn').addEventListener('click', () => {
  window.history.back(); // Goes back to previous page
});
