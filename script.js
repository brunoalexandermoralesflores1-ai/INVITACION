// Datos extraídos de BODA.pdf. Los campos vacíos quedan pendientes.
const WEDDING = {
  bride: "Shirley",
  groom: "Osmar",
  date: "2027-01-16T14:00:00", // Cuenta regresiva hasta la ceremonia civil
  brideParents: "José Yrene Ypanaque Reyes †|Carmen Rosa Flores Serna",
  groomParents: "Juan---- Espino Vásquez|Rosa Marcelo Gonzáles",
  ringGodparents: "Juan Manuel Espino Marcelo|Zayra Del Rosario Mendoza Fernández de Espino",
  witnesses: "Gregorio Marcelo Gonzáles|Marylin Espinoza Balvin",
  bouquetGodmother: "Milagros Natali Ypanaque Flores",
  ceremonyTime: "2:00 p. m.",
  receptionTime: "1:00 p. m.",
  lunchTime: "3:00 p. m.",
  danceTime: "4:00 p. m.",
  venue: "Los Algarrobos|Calle Cajamarca #298 - Los Algarrobos|Picsi",
  venueMap: "https://www.google.com/maps/search/?api=1&query=Calle+Cajamarca+298+Los+Algarrobos+Picsi",
  giftAddresses: "Ayacucho #1056 – José L. Ortiz - Chiclayo|Calle Santa Rosa #463 - Picsi",
  brideWhatsapp: "",
  groomWhatsapp: "",
  musicFile: "cancion.mp3"
};
const $ = s => document.querySelector(s);
const set = (name, value) => document.querySelectorAll(`[data-field="${name}"]`).forEach(el => {
  el.innerHTML = String(value ?? "").replaceAll("|", "<br>");
});
["brideShort","groomShort","brideParents","groomParents","ringGodparents","witnesses","bouquetGodmother","ceremonyTime","receptionTime","lunchTime","danceTime","venue","giftAddresses"].forEach(k => set(k, WEDDING[k]));
document.title = `Boda civil | ${WEDDING.bride} & ${WEDDING.groom}`;
const date = new Date(WEDDING.date);
const months = ["ENERO","FEBRERO","MARZO","ABRIL","MAYO","JUNIO","JULIO","AGOSTO","SEPTIEMBRE","OCTUBRE","NOVIEMBRE","DICIEMBRE"];
const days = ["DOMINGO","LUNES","MARTES","MIÉRCOLES","JUEVES","VIERNES","SÁBADO"];
set("weekday", days[date.getDay()]); set("month", months[date.getMonth()]);
set("day", String(date.getDate()).padStart(2,"0")); set("year", date.getFullYear());
document.querySelectorAll('[data-map="venue"]').forEach(a => a.href = WEDDING.venueMap);
function whatsapp(selector, number, person) {
  const a = $(selector); if (!a) return;
  if (number) a.href = `https://wa.me/${number}?text=${encodeURIComponent(`Confirmo mi asistencia a la boda civil de ${WEDDING.bride} y ${WEDDING.groom}.`)}`;
  else a.addEventListener("click", e => { e.preventDefault(); alert(`Falta agregar el número de WhatsApp ${person} en script.js.`); });
}
whatsapp('[data-whatsapp="bride"]', WEDDING.brideWhatsapp, "Shirley");
whatsapp('[data-whatsapp="groom"]', WEDDING.groomWhatsapp, "Osmar");
function tick() {
  let n = Math.max(0, date.getTime()-Date.now()), d=Math.floor(n/86400000); n%=86400000;
  let h=Math.floor(n/3600000); n%=3600000; let m=Math.floor(n/60000), s=Math.floor(n%60000/1000);
  $("#days").textContent=String(d).padStart(3,"0"); $("#hours").textContent=String(h).padStart(2,"0");
  $("#minutes").textContent=String(m).padStart(2,"0"); $("#seconds").textContent=String(s).padStart(2,"0");
}
tick(); setInterval(tick,1000);
const audio=$("#weddingAudio");
if(WEDDING.musicFile) audio.src=WEDDING.musicFile;
$("#musicToggle").addEventListener("click", async()=>{
  if(!audio.src){alert("La música está pendiente: agrega un MP3 y su ruta en musicFile.");return;}
  if(audio.paused){try{await audio.play();$("#musicLabel").textContent="Pausar canción";}catch(e){alert("No se pudo reproducir el audio.");}}
  else{audio.pause();$("#musicLabel").textContent="Reproducir canción";}
});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
