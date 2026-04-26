function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Name and Email cannot be empty!");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}