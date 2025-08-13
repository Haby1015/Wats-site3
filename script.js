// Animation au scroll (affiche .fade-in)
document.addEventListener("scroll", () => {
    document.querySelectorAll(".fade-in").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
});
// Déclenche une première fois au chargement
window.addEventListener("load", () => {
    document.dispatchEvent(new Event("scroll"));
});

// Menu mobile
function toggleMenu() {
    document.getElementById("nav-menu").classList.toggle("show");
}
// Fermer le menu en cliquant sur un lien (mobile)
document.querySelectorAll("#nav-menu a").forEach(a => {
    a.addEventListener("click", () => document.getElementById("nav-menu").classList.remove("show"));
});

// Diaporama automatique
let slideIndex = 0;
function showSlides() {
    const slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) slides[i].style.display = "none";
    slideIndex++;
    if (slideIndex > slides.length) slideIndex = 1;
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 4000); // change toutes les 4s
}
showSlides();

// Formulaire => ouvre WhatsApp avec message pré-rempli
const waForm = document.getElementById("order-form");
if (waForm) {
    waForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("name").value.trim();
        const product = document.getElementById("product").value.trim();
        const message = document.getElementById("message").value.trim();

        const text = `Bonjour, je m'appelle ${name}.
Je souhaite des informations / commander : ${product}.
Détails : ${message}`;

        const encoded = encodeURIComponent(text);
        const phone = "221769285415"; // Numéro WATS
        const url = `https://wa.me/${phone}?text=${encoded}`;
        window.open(url, "_blank");
    });
}
