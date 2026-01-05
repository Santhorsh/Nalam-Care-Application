document.addEventListener('DOMContentLoaded', () => {
    const sendButton = document.getElementById('send-button');
    const backButton = document.getElementById('back-button');
    const textarea = document.querySelector('textarea');

    sendButton.addEventListener('click', () => {
        const message = textarea.value.trim();
        if (message) {
            alert(`Mail sent successfully:\n\n${message}`);
            textarea.value = "";
        } else {
            alert("Please enter a message before sending.");
        }
    });

    backButton.addEventListener('click', () => {
        window.location.href = 'Patient Dashboard.html';
    });
});
