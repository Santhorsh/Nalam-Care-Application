document.addEventListener('DOMContentLoaded', () => {
    const addNewForm = document.getElementById('add-patient-form'); // Match HTML form ID
    const backButton = document.getElementById('back-button');

    // Custom alert function
    function alertMessage(message, type = 'info', callback) {
        const existingAlert = document.getElementById('custom-alert');
        if (existingAlert) existingAlert.remove();

        const alertDiv = document.createElement('div');
        alertDiv.id = 'custom-alert';

        // Styling
        Object.assign(alertDiv.style, {
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            padding: '15px 25px',
            color: 'white',
            fontSize: '16px',
            fontWeight: '600',
            borderRadius: '8px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
            zIndex: '10000',
            transition: 'opacity 0.3s ease',
            opacity: '1'
        });

        // Background color by type
        alertDiv.style.backgroundColor =
            type === 'success' ? '#22c55e' :
            type === 'error'   ? '#ef4444' :
                                 '#3b82f6';

        alertDiv.textContent = message;
        document.body.appendChild(alertDiv);

        setTimeout(() => {
            alertDiv.style.opacity = '0';
            setTimeout(() => {
                alertDiv.remove();
                if (callback) callback();
            }, 300);
        }, 1500);
    }

    // Form Submit
    addNewForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = {
            name:       document.getElementById('name').value.trim(),
            nic:        document.getElementById('nic').value.trim(),
            dob:        document.getElementById('dob').value.trim(),
            email:      document.getElementById('email').value.trim(),
            address:    document.getElementById('address').value.trim(),
            contactNo:  document.getElementById('contactNo').value.trim(),
            registerNo: document.getElementById('registerNo').value.trim(),
        };

        console.log('Form Submitted!', formData);

        // Success alert and redirect to Pharmacist Profile
        alertMessage('Pharmacist added successfully!', 'success', () => {
            window.location.href = 'Pharmacist Profile.html';
        });

        addNewForm.reset();
    });

    // Back Button – ALWAYS go to Pharmacist Dashboard
    backButton.addEventListener('click', () => {
        alertMessage('Going to Pharmacist Dashboard...', 'info', () => {
            window.location.href = 'Pharmacist Dashboard.html';
        });
    });
});
