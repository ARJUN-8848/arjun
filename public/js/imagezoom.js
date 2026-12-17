
document.addEventListener("DOMContentLoaded", function () {

    const images = document.querySelectorAll(".portfolio-image img");
    const lightbox = document.getElementById("imageLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const closeButton = document.getElementById("lightboxClose");

    // Open image
    images.forEach(function (image) {

        image.addEventListener("click", function () {

            lightboxImage.src = this.src;
            lightboxImage.alt = this.alt;

            lightbox.classList.remove("closing");

            // Force browser to process the initial state
            requestAnimationFrame(function () {
                lightbox.classList.add("active");
            });

            // Prevent background scrolling
            document.body.style.overflow = "hidden";
        });

    });

    // Close function
    function closeLightbox() {

        lightbox.classList.remove("active");
        lightbox.classList.add("closing");

        // Wait for closing animation
        setTimeout(function () {

            lightbox.classList.remove("closing");
            lightboxImage.src = "";

            document.body.style.overflow = "";

        }, 400);
    }

    // Close using X
    closeButton.addEventListener("click", function (event) {
        event.stopPropagation();
        closeLightbox();
    });

    // Close when clicking outside image
    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

    // Close using ESC key
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && lightbox.classList.contains("active")) {
            closeLightbox();
        }

    });

});
