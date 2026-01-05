document.addEventListener('DOMContentLoaded', () => {
  const addPatientForm = document.getElementById('add-patient-form');
  const backButton     = document.getElementById('back-button');

  // Custom alert function
  function alertMessage(message, type = 'info', callback) {
    const existing = document.getElementById('custom-alert');
    if (existing) existing.remove();

    const alertDiv = document.createElement('div');
    alertDiv.id = 'custom-alert';
    alertDiv.textContent = message;

    Object.assign(alertDiv.style, {
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      padding: '15px 25px',
      color: '#fff',
      fontSize: '16px',
      fontWeight: '600',
      borderRadius: '8px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
      zIndex: '10000',
      opacity: '1',
      transition: 'opacity 0.3s ease'
    });

    alertDiv.style.backgroundColor =
      type === 'success' ? '#22c55e' :
      type === 'error'   ? '#ef4444' :
                           '#3b82f6';

    document.body.appendChild(alertDiv);

    setTimeout(() => {
      alertDiv.style.opacity = '0';
      setTimeout(() => {
        alertDiv.remove();
        if (callback) callback();
      }, 300);
    }, 1500);
  }

  // Submit handler
  addPatientForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = {
      name:       document.getElementById('name').value.trim(),
      nic:        document.getElementById('nic').value.trim(),
      dob:        document.getElementById('dob').value.trim(),
      email:      document.getElementById('email').value.trim(),
      address:    document.getElementById('address').value.trim(),
      contactNo:  document.getElementById('contactNo').value.trim(),
      registerNo: document.getElementById('registerNo').value.trim()
    };

    console.log('Form Submitted:', formData);

    // Show success alert then redirect
    alertMessage('Patient added successfully!', 'success', () => {
      window.location.href = 'Patient Profile.html';
    });

    addPatientForm.reset();
  });

  // Back button handler
  backButton.addEventListener('click', () => {
    alertMessage('Returning to Patient Dashboard...', 'info', () => {
      window.location.href = 'Patient Dashboard.html';
    });
  });
});
