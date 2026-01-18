const contactForm = document.querySelector('.contact-form');
const successToast = document.querySelector('.toast');

// Error helper
const toggleError = (inputElement, isError, errorId) => {
  const errorMsg = document.getElementById(errorId);
  if (isError) {
    errorMsg.style.display = 'block';
    inputElement.style.borderColor = 'hsl(0, 66%, 54%)'; // $color-red
  } else {
    errorMsg.style.display = 'none';
    inputElement.style.borderColor = '';
  }
};


const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let isFormValid = true;

  // 1. Validation First & Last Name
  ['first-name', 'last-name'].forEach(id => {
    const input = document.getElementById(id);
    if (input.value.trim() === '') {
      toggleError(input, true, `error-${id}`);
      isFormValid = false;
    } else {
      toggleError(input, false, `error-${id}`);
    }
  });

  // 2. Validation Email
  const emailInput = document.getElementById('email');
  const emailValError = document.getElementById('error-email__validation');
  const emailReqError = document.getElementById('error-email');

  if (emailInput.value.trim() === '') {
    toggleError(emailInput, true, 'error-email');
    emailValError.style.display = 'none';
    isFormValid = false;
  } else if (!isValidEmail(emailInput.value)) {
    toggleError(emailInput, true, 'error-email__validation');
    emailReqError.style.display = 'none';
    isFormValid = false;
  } else {
    toggleError(emailInput, false, 'error-email');
    emailValError.style.display = 'none';
  }

  // 3. Validation Radio (Query Type)
  const queryRadios = document.getElementsByName('query-type');
  const queryError = document.getElementById('error-query');
  const isQuerySelected = Array.from(queryRadios).some(radio => radio.checked);

  if (!isQuerySelected) {
    queryError.style.display = 'block';
    isFormValid = false;
  } else {
    queryError.style.display = 'none';
  }

  // 4. Validationn Message
  const messageInput = document.getElementById('message');
  if (messageInput.value.trim() === '') {
    toggleError(messageInput, true, 'error-message');
    isFormValid = false;
  } else {
    toggleError(messageInput, false, 'error-message');
  }

  // 5. Validation Consent Checkbox
  const consentCheckbox = document.getElementById('consent');
  const consentError = consentCheckbox.closest('.contact-form__checkbox-group').querySelector('.contact-form__error');
  
  if (!consentCheckbox.checked) {
    consentError.style.display = 'block';
    isFormValid = false;
  } else {
    consentError.style.display = 'none';
  }


  if (isFormValid) {
    successToast.classList.add('toast--visible');
    
    // Reset Form
    contactForm.reset();

    // Reset border color
    document.querySelectorAll('.contact-form__input').forEach(input => {
        input.style.borderColor = '';
    });


    window.scrollTo({ top: 0, behavior: 'smooth' });

    setTimeout(() => {
      successToast.classList.remove('toast--visible');
    }, 5000);
  }
});