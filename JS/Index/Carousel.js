const carouselImgs = document.querySelector(".carouselImgs");
const carouselImgsImg = document.querySelectorAll(".carouselImgsImg");

let index = 0;
const maxIndex = carouselImgsImg.length - 1;

let sliderInterval;

function startSlider() {

    sliderInterval = setInterval(() => {

        if (index < maxIndex) {

            carouselImgs.scrollLeft += carouselImgs.clientWidth;
            index++;

        } else {

            carouselImgs.style.scrollBehavior = "auto";

            carouselImgs.scrollLeft = 0;
            index = 0;

            carouselImgs.style.scrollBehavior = "smooth";
        }

    }, 3000);
}

function stopSlider() {
    clearInterval(sliderInterval);
}

startSlider();

carouselImgs.addEventListener("mouseenter", stopSlider);
carouselImgs.addEventListener("mouseleave", startSlider);
