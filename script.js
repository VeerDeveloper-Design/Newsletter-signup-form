const form = document.getElementById('form');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('emailError');
const formCard = document.getElementById('formCard');
const successCard = document.getElementById('successCard');
const submittedEmail = document.getElementById('submittedAddress');
const dismissBtn = document.querySelector('.dismiss-btn');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const emailValue = emailInput.value.trim();
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // --- Empty input ---
  if (emailValue === '') {
    console.log('email input is empty');
    form.classList.add('showError');
    emailError.textContent = 'Please fill in your email address';
    return;
  } else if(!regex.test(emailValue)) {
    console.log('email is not valid');
    form.classList.add('showError');
    emailError.textContent = 'Valid email required';
    return;
  } else {
    formCard.classList.add('hidden');
    successCard.classList.remove('hidden');
    submittedEmail.textContent = emailValue;
  }
});

dismissBtn.addEventListener('click', () => {
    successCard.classList.add('hidden');
    formCard.classList.remove('hidden');
})