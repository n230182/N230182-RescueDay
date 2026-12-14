// ADOPTION BUTTONS

let adoptButtons = document.querySelectorAll(".adopt-btn");

adoptButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get animal details from button attributes

        let animalName = button.dataset.name;
        let animalCategory = button.dataset.category;

        // Fill adoption form fields

        document.getElementById("animalName").value = animalName;
        document.getElementById("animalCategory").value = animalCategory;

        // Clear previous confirmation message

        document.getElementById("adoptionMessage").textContent = "";

        // Scroll to adoption form

        document.getElementById("adoption").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ADOPTION FORM SUBMISSION

let adoptionForm = document.getElementById("adoptionForm");

adoptionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("adopterName").value;
    let animal = document.getElementById("animalName").value;

    document.getElementById("adoptionMessage").textContent =
        "Thank you, " + name + "! Your interest in adopting " +
        animal + " has been received. We will reach you soon.";

    adoptionForm.reset();

});


// DONATION BUTTON

document.getElementById("payBtn").addEventListener("click", function() {

    alert("Thank you for supporting RescueDay! Payment functionality will be available soon.");

});