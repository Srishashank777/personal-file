const photos = [
    "images/photo1.png",
    "images/photo2.png",
    "images/photo3.png",
    "images/photo4.png",
    "images/photo5.png",
    "images/photo6.png",
    "images/photo7.png",
    "images/photo8.png",
    "images/photo9.png",
    "images/photo10.png"
];

let currentPhoto = 0;

function showNextPhoto() {
    console.log("Photos button clicked!");

    const photo = document.getElementById("memoryPhoto");

    photo.src = photos[currentPhoto];

    document.getElementById("photoViewer").style.display = "flex";

    currentPhoto++;

    if (currentPhoto >= photos.length) {
        currentPhoto = 0;
    }
}

function closePhoto() {
    document.getElementById("photoViewer").style.display = "none";
}