
const registerForm = document.getElementById('registerForm');
const message = document.getElementById('message');

registerForm.addEventListener('submit', async function (event) {

    event.preventDefault();

    const full_name = document.getElementById('full_name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirm_password = document.getElementById('confirm_password').value;

    message.textContent = '';

    if (password !== confirm_password) {
        message.textContent = 'Passwords do not match.';
        message.style.color = 'red';
        return;
    }

    try {
        const response = await fetch('/api/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                full_name,
                email,
                password
            })
        });

        const result = await response.json();

        message.textContent = result.message;
        message.style.color = response.ok ? 'green' : 'red';

        if (response.ok) {
            registerForm.reset();
        }

    } catch (error) {
        message.textContent = 'Unable to connect to the server.';
        message.style.color = 'red';
    }
});