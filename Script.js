
// Function to enable Light Mode
function setLight() {

    document.body.classList.add("light-mode");

    document.getElementById("profileImage").src = "Light.svg";

}

// Function to enable Dark Mode
function setDark() {

    document.body.classList.remove("light-mode");

    document.getElementById("profileImage").src = "Dark.svg";

}
