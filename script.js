const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function() {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});
const filterButtons = document.querySelectorAll(".filter-button");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const filter = button.dataset.filter;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        galleryItems.forEach(function(item) {

            if (filter === "all" || item.dataset.category === filter) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }

        });

    });

});

const consultationForm = document.querySelector("#consultation-form");

if (consultationForm) {

    consultationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        document.querySelector("#form-message").textContent =
            "Thank you! This is a demonstration form. No information has been sent.";

        consultationForm.reset();

    });

}

const slideshow = document.querySelector(".slideshow");

if (slideshow) {
    const slides = slideshow.querySelectorAll(".slide");
    const dots = slideshow.querySelectorAll(".dot");
    const prevButton = slideshow.querySelector(".prev");
    const nextButton = slideshow.querySelector(".next");
    const pauseButton = slideshow.querySelector(".slideshow-pause");

    let currentSlide = 0;
    let isPaused = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;
    let slideTimer;

    function showSlide(index) {
        currentSlide = (index + slides.length) % slides.length;

        slides.forEach(function(slide, i) {
            slide.classList.toggle("active", i === currentSlide);
            slide.setAttribute("aria-hidden", i !== currentSlide);
        });

        dots.forEach(function(dot, i) {
            dot.classList.toggle("active", i === currentSlide);
            dot.setAttribute("aria-current", i === currentSlide);
        });
    }

    function startSlideshow() {
        clearInterval(slideTimer);

        if (!isPaused) {
            slideTimer = setInterval(function() {
                showSlide(currentSlide + 1);
            }, 5000);
        }
    }

    nextButton.addEventListener("click", function() {
        showSlide(currentSlide + 1);
        startSlideshow();
    });

    prevButton.addEventListener("click", function() {
        showSlide(currentSlide - 1);
        startSlideshow();
    });

    dots.forEach(function(dot, index) {
        dot.addEventListener("click", function() {
            showSlide(index);
            startSlideshow();
        });
    });

    pauseButton.addEventListener("click", function() {
        isPaused = !isPaused;
        pauseButton.textContent = isPaused ? "Play" : "Pause";
        startSlideshow();
    });

    pauseButton.textContent = isPaused ? "Play" : "Pause";

    showSlide(0);
    startSlideshow();
}

const lightbox = document.querySelector("#lightbox");

if (lightbox) {
    const lightboxImage = document.querySelector("#lightbox-image");
    const lightboxCaption = document.querySelector("#lightbox-caption");
    const lightboxCounter = document.querySelector("#lightbox-counter");

    const closeLightbox = document.querySelector(".lightbox-close");
    const prevLightbox = document.querySelector(".lightbox-prev");
    const nextLightbox = document.querySelector(".lightbox-next");

    let visibleImages = [];
    let currentImage = 0;
    let lastFocusedItem;

    function showLightboxImage(index) {
        currentImage =
            (index + visibleImages.length) % visibleImages.length;

        const image = visibleImages[currentImage];

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightboxCaption.textContent = image.alt;

        lightboxCounter.textContent =
            (currentImage + 1) + " / " + visibleImages.length;
    }

    function openLightbox(item) {
        visibleImages = Array.from(
            document.querySelectorAll(
                ".gallery-item:not(.hidden) img"
            )
        );

        lastFocusedItem = item;

        currentImage = visibleImages.indexOf(
            item.querySelector("img")
        );

        showLightboxImage(currentImage);

        lightbox.showModal();
        document.body.classList.add("lightbox-open");
        closeLightbox.focus();
    }

    galleryItems.forEach(function(item) {
        item.setAttribute("tabindex", "0");
        item.setAttribute("role", "button");
        item.setAttribute(
            "aria-label",
            "Enlarge " + item.querySelector("img").alt
        );

        item.addEventListener("click", function() {
            openLightbox(item);
        });

        item.addEventListener("keydown", function(event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLightbox(item);
            }
        });
    });

    closeLightbox.addEventListener("click", function() {
        lightbox.close();
    });

    prevLightbox.addEventListener("click", function() {
        showLightboxImage(currentImage - 1);
    });

    nextLightbox.addEventListener("click", function() {
        showLightboxImage(currentImage + 1);
    });

    lightbox.addEventListener("click", function(event) {
        if (event.target === lightbox) {
            lightbox.close();
        }
    });

    lightbox.addEventListener("keydown", function(event) {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            showLightboxImage(currentImage - 1);
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            showLightboxImage(currentImage + 1);
        }
    });

    lightbox.addEventListener("close", function() {
        document.body.classList.remove("lightbox-open");

        if (lastFocusedItem) {
            lastFocusedItem.focus();
        }
    });
}
