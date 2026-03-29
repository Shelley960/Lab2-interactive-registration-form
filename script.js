const form = document.getElementById('registrationForm');

const usernameElement = document.getElementById('username');
const emailElement = document.getElementById('email');
const passwordElement = document.getElementById('password');
const confirmPasswordElement = document.getElementById('confirmPassword');

const usernameErrorElement = document.getElementById('usernameError');
const emailErrorElement = document.getElementById('emailError');
const passwordErrorElement = document.getElementById('passwordError');
const confirmPasswordErrorElement = document.getElementById('confirmPasswordError');


window.addEventListener('load', () => {
    const savedUsername = localStorage.getItem('username');
    if (savedUsername) {
        username.value = savedUsername;
    }
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    usernameErrorElement.innerText = "";
    emailErrorElement.innerText = "";
    passwordErrorElement.innerText = "";
    usernameErrorElement.innerText = "";
    confirmPasswordErrorElement.innerText = "";

    let userName = usernameElement.value;
    let email = emailElement.value;
    let password = passwordElement.value;
    let confirmPassword = confirmPasswordElement.value;

    //check username length
    if (userName.length < 3) {
        //error
        usernameErrorElement.innerText = "Username is too short!"; 
        return;       
    }

    //check email
    if (email === '') {
        emailErrorElement.innerText = "Please type in an email address!";
        return;
    }
    if (email.indexOf('@') > -1 ) {
        //there is a @ symbole
        //do nothing
    }
    else {
        emailErrorElement.innerText = "Please enter a valid email with the @ symbol!";
        return;

    }
    if (email.indexOf('.') > -1 ) {
    }
    else {
        emailErrorElement.innerText = "Please enter a valid email with the . symbol!";
        return;

    }

    if (password === '') {
        passwordErrorElement.innerText = "Please type in the password";
        return;
    }
    if (password.length < 8) {
        passwordErrorElement.innerText = "Password needs to be at least 8 characters.";
        return;
    }

    let UpperCasePassword = password;
    let LowerCasePassword = password.toLowerCase();

    if (UpperCasePassword == LowerCasePassword) {
        passwordErrorElement.innerText = "Password needs to be at least 1 Uppercase letter.";
        return;
    }


    UpperCasePassword = password.toUpperCase();
    LowerCasePassword = password;

    if (UpperCasePassword == LowerCasePassword) {

        passwordErrorElement.innerText = "Password needs to be at least 1 Lowercase letter.";
        return;
    }

    let NumberString = "0123456789";
    let foundNumber = false;
    
    for (let i = 0; i < password.length; i++) {
        let thisCharacter = password[i];
        if (NumberString.indexOf(thisCharacter) > -1 ) {
            foundNumber = true;
        }

    }

    if (!foundNumber) {
       passwordErrorElement.innerText = "Password needs to be at least 1 number.";
       return;
    }

    if (password !== confirmPassword) {
       confirmPasswordErrorElement.innerText = "Confirm Password does not match the password.";
       return;
    }

    // we have validated all data successfull
    // add user credentials information to the local storage    
    localStorage.setItem('username', userName);

    //form.reset();
    
});