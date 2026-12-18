
function showForm() {
    document.getElementById("name").focus();
}

const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const course = document.getElementById("course").value;

    const message = document.getElementById("message");

    if (name === "" || phone === "" || course === "") {

        message.textContent = "Please fill all the fields.";
        message.style.color = "red";

    }

    else if (!/^[0-9]{10}$/.test(phone)) {

        message.textContent = "Enter a valid 10-digit phone number.";
        message.style.color = "red";

    }

    else {

        message.textContent = "Thank you " + name +
        "! Your Registration is Successful.";

        message.style.color = "green";

        form.reset();

    }

});
