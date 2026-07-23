// ==============================
// LOADING
// ==============================

window.addEventListener("load", () => {

    const loading = document.getElementById("loading");

    if (loading) {
        loading.style.display = "none";
    }

});

// ==============================
// BUKA UNDANGAN
// ==============================

const openButton = document.getElementById("openInvitation");
const cover = document.getElementById("cover");
const content = document.getElementById("content");
const music = document.getElementById("music");

if (openButton) {

    openButton.addEventListener("click", () => {

        content.style.display = "block";
        content.style.opacity = "0";

setTimeout(() => {
    content.style.transition = "1s";
    content.style.opacity = "1";
},100);

        cover.style.display = "none";

        if (music) {
    music.load();

    music.play().catch((err) => {
        console.log("Musik gagal diputar:", err);
    });
}

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// ==============================
// COUNTDOWN
// ==============================

const targetDate = new Date("August 11, 2026 08:30:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = targetDate - now;

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60))
        /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60))
        /
        1000
    );

    document.getElementById("days").innerText = days;
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

}

updateCountdown();

setInterval(updateCountdown, 1000);

// ==============================
// ANIMASI SCROLL
// ==============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(

(entries) => {

entries.forEach((entry) => {

if (entry.isIntersecting) {

entry.target.classList.add("show");

}

});

},

{
threshold: 0.15
}

);

sections.forEach((section) => {

section.classList.add("hidden");

observer.observe(section);

});

// ==============================
// NAMA TAMU DARI URL
// contoh:
// ?to=Keluarga%20Ahmad
// ==============================

const params = new URLSearchParams(window.location.search);

const guest = params.get("to");

if (guest) {

const guestName = document.getElementById("guestName");

if (guestName) {

guestName.innerText = guest;

}

}
const musicBtn = document.getElementById("musicBtn");

if(musicBtn){

    musicBtn.addEventListener("click",()=>{

        if(music.paused){

            music.play();
            musicBtn.innerHTML="🎵";

        }else{

            music.pause();
            musicBtn.innerHTML="🔇";

        }

    });

}
// ==============================
// SLIDER FOTO
// ==============================

const slides = document.querySelectorAll(".slide");

let index = 0;

if(slides.length > 0){

    setInterval(()=>{

        slides[index].classList.remove("active");

        index++;

        if(index >= slides.length){
            index = 0;
        }

        slides[index].classList.add("active");

    },3000);

}
// ==============================
// RSVP KE WHATSAPP
// ==============================

function kirimWA(){

let nama = document.getElementById("nama").value;
let jumlah = document.getElementById("jumlah").value;
let status = document.getElementById("status").value;
let ucapan = document.getElementById("ucapan").value;

// GANTI NOMOR INI DENGAN NOMOR WHATSAPP KAMU
let nomor = "6282135324834";

let pesan = `Assalamu'alaikum.

Saya ingin mengonfirmasi kehadiran.

👤 Nama : ${nama}

👥 Jumlah Tamu : ${jumlah}

📍 Status : ${status}

💌 Ucapan :
${ucapan}

Terima kasih.`;

window.open(`https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`,"_blank");

}