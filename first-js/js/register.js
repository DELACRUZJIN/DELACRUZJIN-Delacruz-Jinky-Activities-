function register() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const fullName = document.getElementById("fullName").value;

    const error = document.getElementById("error");

    if ((username == "Jink") && (password == "2468") && (confirmPassword == "2468") && (fullName == "Jinky")) {
        error.innerHTML = "Register successful";
        error.style.color = 'green';
        error.style.backgroundColor = 'yellow';
        error.style.visibility = 'visible';
    }

    else {
        error.innerHTML = "Invalid Username or Password";
        error.style.color = 'red';
        error.style.visibility = 'visible';
    }
  }