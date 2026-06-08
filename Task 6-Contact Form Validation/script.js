const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let valid = true;

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("messageError").innerText = "";
    document.getElementById("successMessage").innerText = "";

    if(name === ""){
        document.getElementById("nameError").innerText =
        "Name is required";
        valid = false;
    }

    const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email === ""){
        document.getElementById("emailError").innerText =
        "Email is required";
        valid = false;
    }
    else if(!emailRegex.test(email)){
        document.getElementById("emailError").innerText =
        "Enter valid email";
        valid = false;
    }

    if(message === ""){
        document.getElementById("messageError").innerText =
        "Message is required";
        valid = false;
    }

    if(valid){
        document.getElementById("successMessage").innerText =
        "Form submitted successfully!";
        form.reset();
    }

});