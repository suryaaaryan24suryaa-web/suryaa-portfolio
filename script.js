// GENERATE STARS
const starsContainer = document.getElementById("stars");

for (let i = 0; i < 180; i++) {
    const star = document.createElement("div");

    star.classList.add("star");

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 3 + "s";

    starsContainer.appendChild(star);
}

// SHOOTING STARS
function createShootingStar() {
    const shootingStar = document.createElement("div");

    shootingStar.style.position = "fixed";
    shootingStar.style.width = "120px";
    shootingStar.style.height = "2px";
    shootingStar.style.background =
        "linear-gradient(90deg, transparent, #00d9ff)";
    shootingStar.style.top = Math.random() * 60 + "%";
    shootingStar.style.left = "-150px";
    shootingStar.style.transform = "rotate(-25deg)";
    shootingStar.style.boxShadow = "0 0 12px #00d9ff";
    shootingStar.style.pointerEvents = "none";
    shootingStar.style.zIndex = "-1";

    document.body.appendChild(shootingStar);

    shootingStar.animate(
        [
            { transform: "translate(0, 0) rotate(-25deg)", opacity: 1 },
            { transform: "translate(120vw, 50vh) rotate(-25deg)", opacity: 0 }
        ],
        {
            duration: 1800,
            easing: "ease-in"
        }
    );

    setTimeout(() => shootingStar.remove(), 1900);
}

// CREATE SHOOTING STARS PERIODICALLY
setInterval(createShootingStar, 3500);

// REVEAL SECTIONS ON SCROLL
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".section").forEach(section => {
    section.classList.add("reveal");
    observer.observe(section);
});

// CURRENT YEAR
const year = new Date().getFullYear();

document.querySelector(".footer-end").textContent =
    `© ${year} Suryaa Aryan | Designed Beyond Earth 🚀`;