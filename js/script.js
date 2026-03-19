const sections = document.querySelectorAll(".section");
let current = 0;

const text = "كل سنة وانتي طيبة يا أسماء ❤️";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 70);
    }
}

function startExperience() {
    document.getElementById("overlay").style.display = "none";

    const audio = document.getElementById("bgMusic");
    audio.play().catch(() => {
        console.log("الموبايل مانع الصوت");
    });

    typeEffect();
}

function nextSection() {
    sections[current].classList.remove("active");
    current++;

    if (current < sections.length) {
        sections[current].classList.add("active");
    }

    updateProgress();

    // 🔥 لو آخر سكشن
    if (current === sections.length - 1) {
        createHearts();
    }
}
function updateProgress() {
    let progress = (current / (sections.length - 1)) * 100;
    document.getElementById("progress").style.width = progress + "%";
}

function toggleMode() {
    let body = document.body;
    let watermark = document.getElementById("watermark");

    body.classList.toggle("dark");
    body.classList.toggle("light");

    if (body.classList.contains("dark")) {
        watermark.innerText = "ايه الدنيا ❤️";
    } else {
        watermark.innerText = "كل سنة وانتي طيبة يا لولو";
    }
}
function createHearts() {
    const container = document.getElementById("hearts-container");

    setInterval(() => {
        let heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (Math.random() * 2 + 3) + "s";
        heart.style.fontSize = (Math.random() * 20 + 15) + "px";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);

    }, 300);
}