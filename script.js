const loginForm = document.getElementById('loginForm');
const loginCard = document.getElementById('loginCard');
const successBox = document.getElementById('successBox');
const signInBtn = document.getElementById('signInBtn');
const btnText = document.getElementById('btnText');
const loader = document.getElementById('loader');
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');
const errorMsg = document.getElementById('error-message');

// Toggle Password Visibility
togglePassword.addEventListener('click', () => {
    const isPassword = passwordInput.getAttribute('type') === 'password';
    passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
    togglePassword.classList.toggle('fa-eye');
    togglePassword.classList.toggle('fa-eye-slash');
});

// Handle Login Submission
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = passwordInput.value.trim();

    // Reset UI
    errorMsg.style.display = 'none';
    loginCard.classList.remove('shake');

    if (email === "" || password === "") {
        errorMsg.style.display = 'block';
        loginCard.classList.add('shake');
    } else {
        // Start Loading Effect
        btnText.style.display = 'none';
        loader.style.display = 'block';
        signInBtn.disabled = true;

        // Artificial delay for professional verification feel
        setTimeout(() => {
            loginCard.style.display = 'none';
            successBox.style.display = 'block';
        }, 1500);
    }
});