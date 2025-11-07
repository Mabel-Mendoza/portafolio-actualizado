import "./styles/style.less";

const track = document.querySelector(".carousel-track");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let index = 0;
const slides = document.querySelectorAll(".carousel-track img");
const totalSlides = slides.length;

function showSlide(idx) {
  track.style.transform = `translateX(-${idx * 100}%)`;
}

nextBtn.addEventListener("click", () => {
  index = (index + 1) % totalSlides;
  showSlide(index);
});

prevBtn.addEventListener("click", () => {
  index = (index - 1 + totalSlides) % totalSlides;
  showSlide(index);
});

setInterval(() => {
  index = (index + 1) % totalSlides;
  showSlide(index);
}, 5000);

