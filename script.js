
/* =========================================
   ORION - JAVASCRIPT
========================================= */


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuToggle && navbar) {

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {

        const isOpen = navbar.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Close menu after clicking a link

    navbar.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";

        });

    });

}

/* AUTOMATIC ACTIVE NAVIGATION */

const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".navbar a").forEach(link => {
    const linkPage = link.getAttribute("href").split("/").pop();

    if (linkPage === currentPage) {
        link.classList.add("active");
    } else {
        link.classList.remove("active");
    }
});


/* ORION MANUAL PROGRESS SETTINGS */

// UPDATE THESE VALUES MANUALLY
const challengeProgress = {
    raised: 0,
    target: 10,
    supporters: 0,
    lastUpdated: "Not Updated Yet"
};

function updateProgressTracker() {
    const percentage = Math.min(
        (challengeProgress.raised / challengeProgress.target) * 100,
        100
    );

    document.getElementById("current-amount").textContent =
        "$" + challengeProgress.raised.toFixed(2);

    document.getElementById("target-amount").textContent =
        "of $" + challengeProgress.target;

    document.getElementById("progress-fill").style.width =
        percentage + "%";

    document.getElementById("progress-percent").textContent =
        Math.round(percentage) + "% completed";

    document.getElementById("supporter-count").textContent =
        challengeProgress.supporters +
        (challengeProgress.supporters === 1
            ? " supporter"
            : " supporters");

    document.getElementById("last-updated").textContent =
        challengeProgress.lastUpdated;
}

if (document.getElementById("progress-fill")) {
    updateProgressTracker();
}

