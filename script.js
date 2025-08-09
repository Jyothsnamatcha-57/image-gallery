const scrollContainer = document.getElementById("gallery");
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");

const scrollAmount = 430

// Scroll forward
function scrollNext() {
    if (scrollContainer.scrollLeft + scrollContainer.clientWidth >= scrollContainer.scrollWidth - 5) {
        scrollContainer.scrollLeft = 0;
    } else {
        scrollContainer.scrollLeft += scrollAmount;
    }
}

// Scroll backward
function scrollBack() {
    if (scrollContainer.scrollLeft <= 0) {
        scrollContainer.scrollLeft = scrollContainer.scrollWidth;
    } else {
        scrollContainer.scrollLeft -= scrollAmount;
    }
}

nextBtn.addEventListener("click", scrollNext);
backBtn.addEventListener("click", scrollBack);

// Autoplay every 3 seconds
setInterval(scrollNext, 3000);

// Lightbox/modal functionality
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const closeBtn = document.getElementById("close");

document.querySelectorAll(".gallery span img").forEach((img) => {
    img.addEventListener("click", () => {
        modal.style.display = "flex";
        modalImg.src = img.src;
    });
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});
