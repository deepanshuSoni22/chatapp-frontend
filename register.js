const API_BASE = "http://localhost:8080/api/v1/auth";

async function getCsrfToken() {

    const response = await fetch(
        `${API_BASE}/csrf`,
        {
            credentials: "include"
        }
    );

    const data = await response.json();

    return data.token;
}

document
    .getElementById("registerForm")
    .addEventListener("submit", async (e) => {

        e.preventDefault();

        const csrfToken = await getCsrfToken();

        const response = await fetch(
            `${API_BASE}/register`,
            {
                method: "POST",

                credentials: "include",

                headers: {
                    "Content-Type": "application/json",
                    "X-XSRF-TOKEN": csrfToken
                },

                body: JSON.stringify({
                    username:
                        document.getElementById("username").value,

                    password:
                        document.getElementById("password").value
                })
            }
        );

        const message =
            document.getElementById("message");

        if (response.ok) {

            message.textContent =
                "Registration Successful";

            // setTimeout(() => {
            //     window.location.href =
            //         "login.html";
            // }, 1000);

        } else {

            const error =
                await response.text();

            message.textContent =
                error;
        }
    });