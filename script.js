axios.defaults.withCredentials = true;

// ── runs once on page load (body onload="initCsrf()") ──
async function initCsrf() {
    await axios.get(`http://localhost:8080/api/v1/auth/csrf`);
    // token is now written into XSRF-TOKEN cookie by Spring
}

// ── read from cookie whenever you need it ──
function getCsrfToken() {
    const match = document.cookie
        .split('; ')
        .find(row => row.startsWith('XSRF-TOKEN='));
    return match ? decodeURIComponent(match.split('=')[1]) : null;
}

async function registerUser() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        // Ensure CSRF cookie exists
        const csrfToken = getCsrfToken();

        console.log("Cookies:", csrfToken);


        const response = await axios.post(
            'http://localhost:8080/api/v1/auth/register',
            {
                username,
                password
            },
            {
                headers: {
                    "X-XSRF-TOKEN": csrfToken
                }
            }
        );
        
        // Redirect to login page on successful registration
        // window.location.href = "http://localhost:5500/login.html";

        console.log(`Success: ${JSON.stringify(response.data)}`);

    } catch (error) {

        if (error.response) {
            console.log(
                `Error: ${error.response.status}, ${JSON.stringify(error.response.data)}`
            );
        } else {
            console.log(`Network Error: ${error.message}`);
        }
    }
}

async function loginUser() {

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;

    try {

        // 1. Generate CSRF token and receive XSRF-TOKEN cookie
        const csrfToken = getCsrfToken(); // <-- This will set the cookie in the browser

        // 2. Spring Form Login expects form-urlencoded data
        const formData = new URLSearchParams();

        formData.append("username", username);
        formData.append("password", password);

        // 3. Login
        const response = await axios.post(
            "http://localhost:8080/api/v1/auth/login",
            formData,
            {
                headers: {
                    "X-XSRF-TOKEN": csrfToken,
                    "Content-Type": "application/x-www-form-urlencoded"
                }
            }
        );

        // Redirect to home page on successful login
        window.location.href = "http://localhost:5500/home.html";

        console.log(response);

    } catch (error) {

        if (error.response) {

            console.log(
                `Error ${error.response.status}: ${
                    JSON.stringify(error.response.data)
                }`
            );

        } else {

            console.log(`Network Error: ${error.message}`);
        }
    }
}

async function logoutUser() {
    
    try {
        const csrfToken = getCsrfToken(); // <-- Fetch fresh token

        await axios.post(
            "http://localhost:8080/api/v1/auth/logout",
            new URLSearchParams(),
            {
                headers: {
                    "X-XSRF-TOKEN": csrfToken,
                    "Content-Type": "application/x-www-form-urlencoded"
                }
            }
        );

        // Redirect to login page after logout
        window.location.href = "http://localhost:5500/login.html";

    } catch (error) {
        console.error("Logout failed:", error);
    }
}   

async function loadCurrentUser() {

    try {

        const response = await axios.get(
            "http://localhost:8080/api/v1/auth/me"
        );

        document.getElementById("username").textContent = response.data;

    } catch(error) {

        console.error(error);
    }
}