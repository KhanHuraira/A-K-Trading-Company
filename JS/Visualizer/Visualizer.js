const wallpaperInputsSubmit = document.querySelector(".wallpaperInputsSubmit");

wallpaperInputsSubmit.addEventListener("click", () => {

    const wallpaperHeight = document.querySelector(".wallpaperHeight").value;
    const wallpaperWidth = document.querySelector(".wallpaperWidth").value;
    const wallpaperImg = document.querySelector(".wallpaperImg").files[0];

    const sample = document.querySelector(".sample");

    const imageUrl = URL.createObjectURL(wallpaperImg);

    sample.style.aspectRatio = `${wallpaperWidth} / ${wallpaperHeight}`
    sample.style.backgroundImage = `url("${imageUrl}")`;

    

    console.log(wallpaperHeight, " ", wallpaperWidth, " ", imageUrl);

});