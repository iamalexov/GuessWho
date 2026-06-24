document.getElementById('signupForm').addEventListener('submit', async (event) => {
    event.preventDefault(); //Prevent form submitting the default way


const email = document.getElementById('email').value;
const password = document.getElementById('password').value;


if (!email || !password ) {
    alert('All fields are required.');
    return;
}

if (password.length < 8) {
    alert('Password must be at least 8 characters long.')
    return;
}

try {
    const response = await fetch('/api/signup', {
        method: 'POST',
        headers : {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email,
            password,
        }),
    });

    if (!response.ok) {
        throw new Error('Sign up failed');
    }
    const data = await response.json();

    alert(data.message);
    } catch (error) {
        console.error(error);
        alert('Something went wrong.');
    }


});
