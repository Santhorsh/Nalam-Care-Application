const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');
const modalCloseButton = document.getElementById('modalCloseButton');

const loginForm = document.getElementById('loginForm');
const backButton = document.getElementById('backButton');

loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const username = loginForm.username.value.trim();
    const password = loginForm.password.value.trim();

    const validUsername = "admin";
    const validPassword = "admin123";

    if (username === validUsername && password === validPassword) {
        showModal('Login Successful', 'Welcome back, Admin!', true);
    } else {
        showModal('Login Failed', 'Invalid username or password. Please try again.', false);
    }
});

function showModal(title, message, isSuccess) {
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modal.style.display = 'flex';

    modalCloseButton.onclick = () => {
        modal.style.display = 'none';
        if (isSuccess) {
            window.location.href = 'Admin Dash Board.html';
        }
    };
}

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

backButton.addEventListener('click', () => {
    window.history.back();
});
