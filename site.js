// EDIT YOUR SOCIAL LINKS HERE. Paste each full link between the quotes.
const SOCIAL = {
  "WhatsApp": "https://chat.whatsapp.com/DHDR0DdL4BdFGbd7GgyUaF/",
  "Instagram": "",
  "Facebook": "https://facebook.com/share/1QRbWhjdpk/",
  "TikTok": "https://tiktok.com/@santamariasociety/",
  "YouTube": ""
};

document.querySelectorAll("[data-social]").forEach(box => {
  for (const [name, url] of Object.entries(SOCIAL)) {
    const el = document.createElement(url ? "a" : "span");
    el.className = "btn ghost";
    el.textContent = url ? name : name + " (coming soon)";
    if (url) { el.href = url; el.target = "_blank"; el.rel = "noopener"; }
    box.appendChild(el);
  }
});

const menu = document.querySelector(".menu");
menu.addEventListener("click", () => {
  const open = document.getElementById("nav").classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
});

// Countdown, day counter and today's mysteries (Lagos time)
const [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(new Date()).split("-").map(Number);
const today = Date.UTC(y, m - 1, d), start = Date.UTC(2027, 0, 1), day = Math.round((today - start) / 864e5) + 1;
document.querySelectorAll("[data-count]").forEach(e => {
  if (day < 1) e.textContent = (1 - day) + (day === 0 ? " day" : " days") + " until we begin";
  else if (day <= 365) e.textContent = "Day " + day + " of 365";
  else e.textContent = "365 days of prayer. Thanks be to God.";
});
const mysteries = ["Glorious", "Joyful", "Sorrowful", "Glorious", "Luminous", "Sorrowful", "Joyful"][new Date(today).getUTCDay()];
document.querySelectorAll("[data-today]").forEach(e => {
  e.innerHTML = 'Today we pray the <a href="rosary.html#' + mysteries.toLowerCase() + '">' + mysteries + " Mysteries</a>.";
});
function openTarget() {
  const t = location.hash && document.getElementById(location.hash.slice(1));
  if (t && t.tagName === "DETAILS") t.open = true;
}
addEventListener("hashchange", openTarget); openTarget();

// Registration form (Netlify Forms)
const form = document.getElementById("join");
if (form) form.addEventListener("submit", async ev => {
  ev.preventDefault();
  const status = document.getElementById("status");
  status.textContent = "Sending…";
  try {
    const res = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(new FormData(form)).toString() });
    if (!res.ok) throw new Error();
    location.href = "thank-you.html";
  } catch {
    status.textContent = "Your form was not sent. The form works once the site is live on Netlify. If it already is, please try again.";
  }
});
