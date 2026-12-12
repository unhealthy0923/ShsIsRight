const loginForm = document.querySelector("#login-form");

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(loginForm);
    const loginError = document.querySelector("#login-error");

    if (formData.get("password") === "19791127") {
        window.location.assign("../1979/menu/index.html");
        return;
    } else if (formData.get("password") === "2027") {
        window.location.assign("../2027/menu/index.html");
        return;
    }

    loginError.hidden = false;
    document.querySelector("#login-password").focus();
});