// ==========================
// Elements
// ==========================

const openBtn = document.getElementById("openBtn");
const music = document.getElementById("music");
const title = document.querySelector(".typing");

// ==========================
// Typewriter Effect
// ==========================

const text = "A Special Surprise Is Waiting For You... ❤️";
let index = 0;

title.innerHTML = "";

function typeWriter() {
    if (index < text.length) {
        title.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 80);
    }
}

window.onload = () => {
    typeWriter();
    createHearts();
};

// ==========================
// Floating Hearts
// ==========================

function createHearts() {

    setInterval(() => {

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.classList.add("heart");

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize = (20 + Math.random() * 30) + "px";

        heart.style.animationDuration = (4 + Math.random() * 3) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 7000);

    }, 400);

}

// ==========================
// Open Surprise Button
// ==========================

openBtn.addEventListener("click", () => {

    if (music) {
        music.play().catch(() => {});
    }

    openBtn.innerHTML = "Loading... 🎁";

    openBtn.style.transform = "scale(.9)";

    document.body.style.transition = "1s";
    document.body.style.opacity = "0";

    setTimeout(() => {
        window.location.href = "page2.html";
    }, 1000);

});