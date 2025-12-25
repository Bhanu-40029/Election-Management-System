document.getElementById("loginForm").addEventListener("submit", function (event) {
    event.preventDefault(); // stop page refresh

    const role = document.getElementById("role").value;

    if (role === "admin") {
        window.location.href = "admindash.html";
    }
    else if (role === "controller") {
        window.location.href = "controller.html";
    }
    else if (role === "analyst") {
        window.location.href = "dataanalyst.html";
    }
    else if (role === "voter") {
        window.location.href = "voterlist.html";
    }
    else {
        alert("Please select a role");
    }
});
