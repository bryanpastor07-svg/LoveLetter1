
function openLetter() {

    const scene = document.getElementById("scene");

    scene.classList.add("open");

    document.getElementById("openBtn").style.display = "none";

    setTimeout(() => {
        document.getElementById("closeBtn").style.display = "inline-block";
    }, 1500);

}

function closeLetter() {

    const scene = document.getElementById("scene");

    scene.classList.remove("open");

    document.getElementById("closeBtn").style.display = "none";

    setTimeout(() => {
        document.getElementById("openBtn").style.display = "inline-block";
    }, 1200);

}
