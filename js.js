
const slides = document.querySelector(".flexslider");
const slideItems = document.querySelectorAll(".slides li");
const prevButton = document.querySelector(".prev");
const nextButton = document.querySelector(".next");

let currentIndex = 0;
const totalSlides = slideItems.length;
let autoSlideTimer;

function updateSlidePosition() {
    slides.style.transform = `translateX(-${currentIndex * 100}%)`;
}

function showNextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlidePosition();
}

function showPrevSlide() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlidePosition();
}

function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    startAutoSlide();
}

function startAutoSlide() {
    autoSlideTimer = setInterval(showNextSlide, 3000);
}

nextButton.addEventListener("click", () => {
    showNextSlide();
    resetAutoSlide();
});

prevButton.addEventListener("click", () => {
    showPrevSlide();
    resetAutoSlide();
});

startAutoSlide();

function subscribeNewsletter() {
    var email = document.getElementById("Newsletter-email-customeremail-holder").value;

    if (email && validateEmail(email)) {
        document.querySelector(".newsletter-announcement").style.display = "none";
        var responseMessage = document.getElementById("response-message");
        responseMessage.style.display = "block";
        document.getElementById("Newsletter-email-customeremail-holder").value = "";
    } else {
        alert("Please enter a valid email address.");
    }
}

function validateEmail(email) {
    var regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email);
}
