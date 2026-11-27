const galleryImages = Array.from(document.querySelectorAll(".designs .design"));
const overlay = document.querySelector(".overlay");
const modalImage = document.getElementById("img_01");
const closeButton = document.getElementById("close");
const previousButton = document.querySelector(".prev");
const nextButton = document.querySelector(".next");

let currentImageIndex = 0;
let previouslyFocusedElement = null;
let previousBodyOverflow = "";

function showImage(index) {
    currentImageIndex = (index + galleryImages.length) % galleryImages.length;
    const image = galleryImages[currentImageIndex];
    modalImage.src = image.currentSrc || image.src;
    modalImage.alt = image.alt;
}

function openModal(index) {
    previouslyFocusedElement = galleryImages[index];
    previousBodyOverflow = document.body.style.overflow;
    showImage(index);
    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
    closeButton.focus();
}

function closeModal() {
    overlay.classList.remove("is-open");
    document.body.style.overflow = previousBodyOverflow;
    modalImage.removeAttribute("src");
    if (previouslyFocusedElement) {
        previouslyFocusedElement.focus();
    }
}

galleryImages.forEach((image, index) => {
    image.tabIndex = 0;
    image.addEventListener("click", () => openModal(index));
    image.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openModal(index);
        }
    });
});

closeButton.addEventListener("click", closeModal);
previousButton.addEventListener("click", () => showImage(currentImageIndex - 1));
nextButton.addEventListener("click", () => showImage(currentImageIndex + 1));

overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
        closeModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (!overlay.classList.contains("is-open")) {
        return;
    }

    if (event.key === "Escape") {
        closeModal();
    } else if (event.key === "ArrowLeft") {
        showImage(currentImageIndex - 1);
    } else if (event.key === "ArrowRight") {
        showImage(currentImageIndex + 1);
    }
});