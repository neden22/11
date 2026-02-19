const banner = document.getElementById("cookie-banner");
const acceptBtn = document.getElementById("accept-cookies");

if (!localStorage.getItem("cookiesConsent")) {
    banner.classList.remove("hidden");
}

acceptBtn.addEventListener("click", () => {
    localStorage.setItem("cookiesConsent", "true");
    banner.classList.add("hidden");
});