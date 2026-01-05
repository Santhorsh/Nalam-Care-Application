document.getElementById("searchBtn").addEventListener("click", () => {
    const id = document.getElementById("searchId").value.trim();
    if (id) {
        alert(`Searching for ID: ${id}`);
    } else {
        alert("Please enter an ID to search.");
    }
});
