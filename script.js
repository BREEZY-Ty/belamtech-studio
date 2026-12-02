document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
// Add each app's public Google Play URL in this file before launch.
const playLinks = {
  dhikra: "",
  quran: ""
};
document.querySelectorAll("[data-play-link]").forEach(link => {
  const url = playLinks[link.dataset.playLink];
  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    link.closest(".app-card").querySelector(".status").textContent = "AVAILABLE ON GOOGLE PLAY";
  } else {
    link.addEventListener("click", event => {
      event.preventDefault();
      alert("This app's Google Play link will be added when it is published.");
    });
  }
});
