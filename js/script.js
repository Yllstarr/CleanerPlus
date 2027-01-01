// =========================================
// 01. Footer year
// =========================================

// Finds the element that displays the year.
const footerYear = document.getElementById("footerYear");

// Shows the current year using the browser's date.
footerYear.textContent = new Date().getFullYear();


// =========================================
// 02. Back-to-top button
// =========================================

// Finds the floating back-to-top button.
const backToTop = document.getElementById("backToTop");

// Shows the button when the visitor scrolls down the page.
window.addEventListener("scroll", function () {

    // Checks whether the page has scrolled more than 350 pixels.
    if (window.scrollY > 350) {
        backToTop.classList.remove("d-none");
    } else {
        backToTop.classList.add("d-none");
    }

});

// Returns to the top when the button is clicked.
backToTop.addEventListener("click", function () {
    window.scrollTo(0, 0);
});


// =========================================
// 03. Contact and booking form validation
// =========================================

// Finds the demonstration forms on the current page.
const demoForms = document.querySelectorAll(".ym-demo-form");

// Adds the same simple submit behavior to each form.
demoForms.forEach(function (form) {

    // Runs after the browser validates required fields and email.
    form.addEventListener("submit", function (event) {

        // Prevents real submission or page refresh.
        event.preventDefault();

        // Finds the Bootstrap success alert inside the current form.
        const message = form.querySelector(".alert-success");

        // Shows a clear message without claiming that anything was sent.
        message.textContent = "Form preview successful. This is a demonstration; nothing was sent or saved.";
        message.classList.remove("d-none");

        // Clears the form so example details do not remain on the page.
        form.reset();

    });

});


// =========================================
// 04. Booking date and selected service
// =========================================

// Finds the booking date input.
const bookingDate = document.getElementById("bookingDate");

// Builds today's date in the format expected by an HTML date input.
const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

// Prevents selecting a date in the past.
bookingDate.min = year + "-" + month + "-" + day;

// Finds the Bootstrap modal and its service selection field.
const bookingModal = document.getElementById("bookingModal");
const bookingService = document.getElementById("bookingService");

// Runs when Bootstrap is about to open the modal.
bookingModal.addEventListener("show.bs.modal", function (event) {

    // Hides any success message from an earlier booking preview.
    bookingModal.querySelector(".alert-success").classList.add("d-none");

    // Checks whether the opening button specifies a particular service.
    const bookingButton = event.relatedTarget;
    if (bookingButton && bookingButton.dataset.service) {
        bookingService.value = bookingButton.dataset.service;
    }

});


// =========================================
// 05. Service and gallery filters
// =========================================

// Finds the filter buttons and filterable items on this page.
const filterButtons = document.querySelectorAll(".ym-filter");
const filterItems = document.querySelectorAll(".ym-filter-item");

// Adds click behavior to every filter button.
filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Reads the category stored in the clicked button.
        const category = button.dataset.filter;

        // Resets every button's visual and accessibility state.
        filterButtons.forEach(function (otherButton) {
            otherButton.classList.remove("active");
            otherButton.setAttribute("aria-pressed", "false");
        });

        // Marks the clicked button as the selected filter.
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        // Shows every item for All, or only items matching the category.
        filterItems.forEach(function (item) {
            if (category === "all" || item.dataset.category === category) {
                item.classList.remove("d-none");
            } else {
                item.classList.add("d-none");
            }
        });

    });

});


// =========================================
// 06. Cleaning price calculator
// =========================================

// Finds the calculator form only on the pricing page.
const calculator = document.getElementById("priceCalculator");

// Checks that the calculator exists before accessing its inputs.
if (calculator) {

    // Finds the service, quantity, label and result elements.
    const priceService = document.getElementById("priceService");
    const priceQuantity = document.getElementById("priceQuantity");
    const quantityLabel = document.getElementById("quantityLabel");
    const priceResult = document.getElementById("priceResult");

    // Calculates the estimated total and updates the result.
    function calculatePrice() {

        // Converts the selected rate and quantity into numbers.
        const rate = Number(priceService.value);
        const quantity = Number(priceQuantity.value);

        // Reads the correct unit from the selected service option.
        const selectedOption = priceService.options[priceService.selectedIndex];
        quantityLabel.textContent = "Number of " + selectedOption.dataset.unit;

        // Checks that the quantity is valid before calculating.
        if (priceQuantity.checkValidity()) {

            // Multiplies the sample rate by the quantity.
            const total = rate * quantity;

            // Formats the total with exactly two decimal places.
            priceResult.textContent = "€" + total.toFixed(2);

        } else {

            // Avoids showing a misleading total for an invalid number.
            priceResult.textContent = "—";

        }
    }

    // Updates the result when the service or quantity changes.
    priceService.addEventListener("change", calculatePrice);
    priceQuantity.addEventListener("input", calculatePrice);

    // Calculates the total when the form is submitted.
    calculator.addEventListener("submit", function (event) {

        // Stops the form from refreshing the page.
        event.preventDefault();

        // Calls the same calculation function.
        calculatePrice();

    });

    // Shows the default estimated total when the page loads.
    calculatePrice();

}
