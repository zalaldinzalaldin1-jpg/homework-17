document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const fields = ["username", "email", "password", "retypepassword"];
    fields.forEach(field => {
        document.getElementById(field).classList.remove("error");
        document.getElementById(field + "Error").innerText = "";
    });

    let hasError = false;

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const retypepassword = document.getElementById("retypepassword").value.trim();

    if (username === "") {
        setError("username", "Username cannot be blank");
        hasError = true;
    }

    if (email === "") {
        setError("email", "Email cannot be blank");
        hasError = true;
    }

    if (password === "") {
        setError("password", "Password cannot be blank");
        hasError = true;
    }

    if (retypepassword === "") {
        setError("retypepassword", "Field cannot be blank");
        hasError = true;
    } else if (password !== retypepassword) {
        setError("retypepassword", "Passwords do not match");
        hasError = true;
    }

    if (!hasError) {
        alert("Form submitted successfully!");
    }
});

function setError(id, message) {
    document.getElementById(id).classList.add("error");
    document.getElementById(id + "Error").innerText = message;
}
