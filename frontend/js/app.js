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

window.location.href = "profile.html";


});
