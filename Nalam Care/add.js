document.addEventListener('DOMContentLoaded', () => {
    const addNewForm = document.getElementById('add-new-form');
    const backButton = document.getElementById('back-button');

    function alertMessage(message, type = 'info', callback) {
        const existingAlert = document.getElementById('custom-alert');
        if (existingAlert) existingAlert.remove();

        const alertDiv = document.createElement('div');
        alertDiv.id = 'custom-alert';

        // Styling
        alertDiv.style.position = 'fixed';
        alertDiv.style.top = '50%';
        alertDiv.style.left = '50%';
        alertDiv.style.transform = 'translate(-50%, -50%)';
        alertDiv.style.padding = '15px 25px';
        alertDiv.style.color = 'white';
        alertDiv.style.fontSize = '16px';
        alertDiv.style.fontWeight = '600';
        alertDiv.style.borderRadius = '8px';
        alertDiv.style.boxShadow = '0 4px 10px rgba(0,0,0,0.3)';
        alertDiv.style.zIndex = '10000';
        alertDiv.style.transition = 'opacity 0.3s ease';
        alertDiv.style.opacity = '1';

        // Background color based on type
        if (type === 'success') {
            alertDiv.style.backgroundColor = '#22c55e';
        } else if (type === 'error') {
            alertDiv.style.backgroundColor = '#ef4444';
        } else {
            alertDiv.style.backgroundColor = '#3b82f6';
        }

        alertDiv.textContent = message;
        document.body.appendChild(alertDiv);

        setTimeout(() => {
            alertDiv.style.opacity = '0';
            setTimeout(() => {
                alertDiv.remove();
                if (callback) callback(); // Call callback after alert disappears
            }, 300);
        }, 1500); // alert visible for 1.5s
    }

    // Form Submit
    addNewForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = {
            name: document.getElementById('name').value.trim(),
            nic: document.getElementById('nic').value.trim(),
            registerNo: document.getElementById('registerNo').value.trim(),
            email: document.getElementById('email').value.trim(),
            address: document.getElementById('address').value.trim(),
            contactNo: document.getElementById('contactNo').value.trim(),
            position: document.getElementById('position').value.trim(),
            dob: document.getElementById('dob').value.trim(),
        };

        console.log('Form Submitted!', formData);

        // Show success message and redirect after it disappears
        alertMessage('Doctor added successfully!', 'success', () => {
            window.location.href = 'Doctor profile.html';
        });

        addNewForm.reset();
    });

    // Back Button
    backButton.addEventListener('click', () => {
        alertMessage('Going back to the previous page...', 'info', () => {
            window.history.back();
        });
    });
});
