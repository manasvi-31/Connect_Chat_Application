
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const authMessage = document.getElementById("authMessage");

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

// SWITCH TO REGISTRATION
showRegister.addEventListener("click", (event) => {
    event.preventDefault();

    loginForm.hidden = true;
    registerForm.hidden = false;
    authMessage.textContent = "";
});

// SWITCH TO LOGIN
showLogin.addEventListener("click", (event) => {
    event.preventDefault();

    registerForm.hidden = true;
    loginForm.hidden = false;
    authMessage.textContent = "";
});

// REGISTER USER
registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    authMessage.textContent = "Creating your account...";

    const userData = {
        name: document.getElementById("registerName").value,
        email: document.getElementById("registerEmail").value,
        password: document.getElementById("registerPassword").value
    };

    try {
        const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify(userData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        authMessage.textContent = "Registration successful!";

        window.location.href = "/";

    } catch (error) {
        authMessage.textContent = error.message;
    }
});

// LOGIN USER
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    authMessage.textContent = "Logging in...";

    const userData = {
        email: document.getElementById("loginEmail").value,
        password: document.getElementById("loginPassword").value
    };

    try {
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify(userData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        authMessage.textContent = "Login successful!";

        window.location.href = "/";

    } catch (error) {
        authMessage.textContent = error.message;
    }
});
