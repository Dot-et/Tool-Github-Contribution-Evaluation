
const loginForm = document.getElementById('loginForm');
const message = document.getElementById('message');

loginForm.addEventListener('submit', async function(event) {

    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    message.textContent = 'Please wait...';
    message.style.color = 'blue';

    try {

        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const result = await response.json();

        if (response.ok) {

            message.textContent = result.message;
            message.style.color = 'green';

            window.location.href = 'dashboard.html';

        } else {

            message.textContent = result.message;
            message.style.color = 'red';

        }

    } catch (error) {

        message.textContent = 'Unable to connect to the server.';
        message.style.color = 'red';

    }

});
