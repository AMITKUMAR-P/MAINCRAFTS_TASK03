// FORM SUBMISSION
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();
        let mobile_no = document.getElementById("mobile_no").value.trim();
        let error = document.getElementById("error");

        // VALIDATION
        if (name === "" || email === "" || message === "") {
            error.textContent = "All fields are required!";
            return;
        }

        error.textContent = "";

        // GET OLD DATA
        let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

        // ADD NEW DATA
        submissions.push({ name, email, message });

        // SAVE TO LOCALSTORAGE
        localStorage.setItem("submissions", JSON.stringify(submissions));

        alert("Form submitted successfully!");

        form.reset();
    });
}


// DISPLAY DATA (for submissions page)
const dataContainer = document.getElementById("dataContainer");

if (dataContainer) {
    let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

    if (submissions.length === 0) {
        dataContainer.innerHTML = "<p>No submissions yet.</p>";
    } else {
        submissions.forEach((item) => {
            let div = document.createElement("div");
            div.classList.add("card");

            div.innerHTML = `
                <h3>${item.name}</h3>
                <p><strong>Email:</strong> ${item.email}</p>
                <p><strong>Message:</strong> ${item.message}</p>
            `;

            dataContainer.appendChild(div);
        });
    }
}