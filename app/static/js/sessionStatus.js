document.addEventListener("DOMContentLoaded", () => {
    const loginBtn = document.getElementById("login-btn");
    const registerBtn = document.getElementById("register-btn");
    const logoutBtn = document.getElementById("logout-btn");

    fetch("/session-status")
        .then(res => res.json())
        .then(data => {
            if (data.logged_in) {
                loginBtn.style.display = "none";
                registerBtn.style.display = "none";
                logoutBtn.style.display = "inline-block";
            } else {
                loginBtn.style.display = "inline-block";
                registerBtn.style.display = "inline-block";
                logoutBtn.style.display = "none";
            }
        })
        .catch(err => console.error("Error al verificar la sesión:", err));
});