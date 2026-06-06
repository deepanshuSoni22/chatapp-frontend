const API_BASE = "http://localhost:8080/api/v1/auth";

/*
|--------------------------------------------------------------------------
| CSRF
|--------------------------------------------------------------------------
*/
async function getCsrfToken() {

    const response = await fetch(
        `${API_BASE}/csrf`,
        {
            credentials: "include"
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch CSRF token");
    }

    const data = await response.json();

    return data.token;
}

/*
|--------------------------------------------------------------------------
| UI HELPERS
|--------------------------------------------------------------------------
*/
function showGuestView() {

    document
        .getElementById("guestSection")
        .style.display = "block";

    document
        .getElementById("userSection")
        .style.display = "none";
}

function showAuthenticatedView(username) {

    document
        .getElementById("guestSection")
        .style.display = "none";

    document
        .getElementById("userSection")
        .style.display = "block";

    document
        .getElementById("loggedUsername")
        .textContent = username;
}

/*
|--------------------------------------------------------------------------
| CHECK AUTH
|--------------------------------------------------------------------------
*/
async function checkAuth() {

    try {

        const response = await fetch(
            `${API_BASE}/me`,
            {
                credentials: "include"
            }
        );

        if (response.status === 401) {
            showGuestView();
            return;
        }

        if (!response.ok) {
            showGuestView();
            return;
        }

        const username = await response.text();

        showAuthenticatedView(username);

    } catch (error) {

        console.error(error);

        showGuestView();
    }
}

/*
|--------------------------------------------------------------------------
| LOGIN
|--------------------------------------------------------------------------
*/
async function login(username, password) {

    try {

        const csrfToken = await getCsrfToken();

        const formData = new URLSearchParams();

        formData.append("username", username);
        formData.append("password", password);

        const response = await fetch(
            `${API_BASE}/login`,
            {
                method: "POST",

                credentials: "include",

                headers: {
                    "Content-Type":
                        "application/x-www-form-urlencoded",

                    "X-XSRF-TOKEN":
                        csrfToken
                },

                body: formData
            }
        );

        if (!response.ok) {

            document
                .getElementById("message")
                .textContent =
                    "Invalid username or password";

            return;
        }

        document
            .getElementById("message")
            .textContent =
                "Login successful";

        await checkAuth();

    } catch (error) {

        console.error(error);

        document
            .getElementById("message")
            .textContent =
                "Login failed";
    }
}

/*
|--------------------------------------------------------------------------
| LOGOUT
|--------------------------------------------------------------------------
*/
async function logout() {

    try {

        const csrfToken = await getCsrfToken();

        const response = await fetch(
            `${API_BASE}/logout`,
            {
                method: "POST",

                credentials: "include",

                headers: {
                    "X-XSRF-TOKEN":
                        csrfToken
                }
            }
        );

        if (!response.ok) {
            throw new Error("Logout failed");
        }

        document
            .getElementById("message")
            .textContent =
                "Logged out";

        showGuestView();

    } catch (error) {

        console.error(error);

        document
            .getElementById("message")
            .textContent =
                "Logout failed";
    }
}

/*
|--------------------------------------------------------------------------
| EVENT LISTENERS
|--------------------------------------------------------------------------
*/
document
    .getElementById("loginForm")
    .addEventListener("submit", async (e) => {

        e.preventDefault();

        const username =
            document.getElementById("username").value;

        const password =
            document.getElementById("password").value;

        await login(username, password);
    });

document
    .getElementById("logoutBtn")
    .addEventListener("click", async () => {

        await logout();
    });

/*
|--------------------------------------------------------------------------
| APP STARTUP
|--------------------------------------------------------------------------
*/
checkAuth();