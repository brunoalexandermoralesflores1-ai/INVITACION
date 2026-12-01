// DATOS DE EJEMPLO: cambia estos valores para personalizar la invitación.
const WEDDING = {
  bride: "Cecilia",
  groom: "Stefano",
  date: "2027-02-09T16:30:00", // AAAA-MM-DDTHH:mm
  brideParents: "Luis Fernando Ramos Salazar|Valeria Sánchez Alarcón",
  groomParents: "Carlos Paredes Villanueva|Mariana Torres Gutiérrez",
  ringGodparents: "Alonso Solís Sánchez",
  ceremonyTime: "16:30",
  church: "Parroquia Nuestra Señora|Av. Central 458, Distrito Nuevo",
  venue: "Jardín Los Olivos|Av. Central 458, Distrito Nuevo",
  receptionTime: "18:30",
  churchMap: "https://maps.google.com/?q=Parroquia+Nuestra+Senora+Lima",
  venueMap: "https://maps.google.com/?q=Jardin+de+eventos+Lima",
  accountLink: "#", // Pega aquí el enlace o información de regalos/cuenta
  giftsLink: "#",
  brideWhatsapp: "", // Ejemplo: 51987654321 (código país + número, sin + ni espacios)
  groomWhatsapp: "",
  musicFile: "assets/cancion.mp3" // Ruta a un MP3 local, por ejemplo: assets/cancion.mp3
};

const $ = (s) => document.querySelector(s);
const set = (name, value) => document.querySelectorAll(`[data-field="${name}"]`).forEach(el => {
  el.innerHTML = String(value).replaceAll("|", "<br>");
});
set("brideShort", WEDDING.bride); set("groomShort", WEDDING.groom);
set("brideParents", WEDDING.brideParents); set("groomParents", WEDDING.groomParents);
set("ringGodparents", WEDDING.ringGodparents);
set("ceremonyTime", WEDDING.ceremonyTime); set("receptionTime", WEDDING.receptionTime);
set("church", WEDDING.church); set("venue", WEDDING.venue);
document.title = `¡Nos casamos! | ${WEDDING.bride} & ${WEDDING.groom}`;
const weddingDate = new Date(WEDDING.date);
const months = ["ENERO","FEBRERO","MARZO","ABRIL","MAYO","JUNIO","JULIO","AGOSTO","SEPTIEMBRE","OCTUBRE","NOVIEMBRE","DICIEMBRE"];
const weekdays = ["DOMINGO","LUNES","MARTES","MIÉRCOLES","JUEVES","VIERNES","SÁBADO"];
set("weekday", weekdays[weddingDate.getDay()]); set("month", months[weddingDate.getMonth()]);
set("day", String(weddingDate.getDate()).padStart(2,"0")); set("year", weddingDate.getFullYear());
document.querySelector('[data-map="church"]').href = WEDDING.churchMap;
document.querySelector('[data-map="venue"]').href = WEDDING.venueMap;
document.querySelector('[data-link="account"]').href = WEDDING.accountLink;
document.querySelector('[data-link="gifts"]').href = WEDDING.giftsLink;
function setWhatsApp(selector, number, label) {
  const a = document.querySelector(selector);
  if (number) a.href = `https://wa.me/${number}?text=${encodeURIComponent(`¡Hola! Confirmo mi asistencia a la boda de ${WEDDING.bride} y ${WEDDING.groom}.`)}`;
  else { a.href = "#"; a.addEventListener("click", e => {e.preventDefault(); alert("Número de WhatsApp de ejemplo: agrega el número real en script.js.");}); }
}
setWhatsApp('[data-whatsapp="bride"]', WEDDING.brideWhatsapp);
setWhatsApp('[data-whatsapp="groom"]', WEDDING.groomWhatsapp);

function tick() {
  let diff = Math.max(0, weddingDate.getTime() - Date.now());
  const d = Math.floor(diff / 86400000); diff %= 86400000;
  const h = Math.floor(diff / 3600000); diff %= 3600000;
  const m = Math.floor(diff / 60000); const s = Math.floor((diff % 60000) / 1000);
  $("#days").textContent = String(d).padStart(3,"0");
  $("#hours").textContent = String(h).padStart(2,"0");
  $("#minutes").textContent = String(m).padStart(2,"0");
  $("#seconds").textContent = String(s).padStart(2,"0");
}
tick(); setInterval(tick,1000);

const audio = $("#weddingAudio"), musicBtn = $("#musicToggle");
if (WEDDING.musicFile) audio.src = WEDDING.musicFile;
musicBtn.addEventListener("click", async () => {
  if (!audio.src) { alert("Agrega un archivo MP3 y su ruta en musicFile, dentro de script.js."); return; }
  if (audio.paused) { try { await audio.play(); musicBtn.querySelector("#musicLabel").textContent = "Pausar canción"; } catch(e) { alert("No se pudo reproducir el audio."); } }
  else { audio.pause(); $("#musicLabel").textContent = "Reproducir canción"; }
});
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
}), {threshold:.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
