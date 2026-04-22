const form = document.getElementById('registrationForm');
const username = document.getElementById('username');
const email = document.getElementById('email');
const number = document.getElementById('number');
const password = document.getElementById('Password');

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const numberError = document.getElementById('number-error');
const passwordError = document.getElementById('password-error');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    // 1. Username Validation
    if (username.value.trim() === '') {
        nameError.textContent = 'Username is required';
    } else {
        nameError.textContent = '';
    }

    // 2. Email Validation
    if (email.value.trim() === '') {
        emailError.textContent = 'Email is required';
    } else if (!email.value.includes('@') || !email.value.includes('.')) {
        emailError.textContent = 'Please enter a valid email address';
    } else {
        emailError.textContent = '';
    }

    // 3. Phone Number Validation
    if (number.value.trim() === '') {
        numberError.textContent = 'Phone number is required';
    } else if (number.value.trim().length < 10) {
        numberError.textContent = 'Phone number must be at least 10 digits';
    } else {
        numberError.textContent = '';
    }

    // 4. Password Strength Validation
    if (password.value.trim() === '') {
        passwordError.textContent = 'Password is required';
    } else if (password.value.trim().length < 8) {
        passwordError.textContent = 'Password must be at least 8 characters';
    } else {
        passwordError.textContent = '';
    }

    // 5. The Final Success Check
    if (nameError.textContent === '' && 
        emailError.textContent === '' && 
        numberError.textContent === '' && 
        passwordError.textContent === '') {
        
        alert('Registration Successful!');
        form.reset(); // This automatically clears all the boxes!
    }
});