
// Thunder Speed Park
// Global JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // GLOBAL IMAGE LIGHTBOX
    // ==========================================

    // Select every photograph inside the main content
    const images = document.querySelectorAll("main img");

    // Create the lightbox
    const lightbox = document.createElement("dialog");

    lightbox.classList.add("lightbox");
    lightbox.setAttribute("aria-label", "Enlarged photograph");

    // Create the close button
    const closeButton = document.createElement("button");

    closeButton.classList.add("lightbox-close");
    closeButton.type = "button";
    closeButton.textContent = "Close ×";
    closeButton.setAttribute("aria-label", "Close photograph");

    // Create the enlarged image
    const lightboxImage = document.createElement("img");

    lightboxImage.alt = "";

    // Add elements to the lightbox
    lightbox.appendChild(closeButton);
    lightbox.appendChild(lightboxImage);

    // Add the lightbox to the page
    document.body.appendChild(lightbox);

    // Remember which photograph was opened
    let activeImage = null;

    // Open the lightbox
    function openLightbox(image) {

        activeImage = image;

        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;

        lightbox.showModal();

        document.body.style.overflow = "hidden";

        closeButton.focus();

    }

    // Close the lightbox
    function closeLightbox() {

        lightbox.close();

    }

    // Make every photograph clickable
    images.forEach(function (image) {

        image.classList.add("clickable-image");

        image.setAttribute("tabindex", "0");
        image.setAttribute("role", "button");

        image.setAttribute(
            "aria-label",
            "Enlarge photograph: " + image.alt
        );

        // Open with a mouse click
        image.addEventListener("click", function () {

            openLightbox(image);

        });

        // Open using the keyboard
        image.addEventListener("keydown", function (event) {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                openLightbox(image);

            }

        });

    });

    // Close using the close button
    closeButton.addEventListener("click", closeLightbox);

    // Close when clicking outside the photograph
    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });

    // Restore the page after closing
    // Also handles closing with the Escape key
    lightbox.addEventListener("close", function () {

        document.body.style.overflow = "";

        lightboxImage.removeAttribute("src");

        if (activeImage) {

            activeImage.focus();

            activeImage = null;

        }

    });


    // ==========================================
    // CONTACT FORM
    // ==========================================

    const contactForm = document.getElementById("contact-form");
    const contactSubmit = document.getElementById("contact-submit");
    const formStatus = document.getElementById("form-status");

    // Only run this section on the information page
    if (contactForm && contactSubmit && formStatus) {

        // Handle the demonstration form
        contactForm.addEventListener("submit", function (event) {

            // Prevent information from being transmitted
            event.preventDefault();

            const firstName =
                document.getElementById("first-name").value;

            // Display a confirmation message
            formStatus.textContent =
                "Thank you, " + firstName +
                "! Your demonstration form was completed successfully. " +
                "No message was transmitted.";

            // Reset the form
            contactForm.reset();

        });

        // Enable the form after JavaScript is loaded
        contactSubmit.disabled = false;

    }

});
