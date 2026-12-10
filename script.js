function uzspidiniSadalu() {
    const hash = window.location.hash;
    document.querySelectorAll(".spid").forEach((part) => {
        part.classList.remove("spid");
    });
    if (!hash || hash.length < 2) return;

    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    void target.offsetWidth;
    target.classList.add("spid");

    setTimeout(() => {
        target.classList.remove("spid");
    }, 2600);
}

const bildeTtt = document.getElementById("bilde-Ttt");
const bildeBilde = document.getElementById("bilde-Ttt-bilde");
const bildeAizvert = document.getElementById("bilde-Ttt-aizvert");

function atverSadalu(hash) {
    if (!document.querySelector(".tab-sekcija")) return;

    const targetHash = tabMap[hash] ? hash : "#sakums";
    const aktivsId = tabMap[targetHash];

    document.querySelectorAll(".tab-sekcija").forEach((el) => {
        el.classList.remove("aktivs-tab");
    });

    aktivsId.forEach((id) => {
        const sec = document.getElementById(id);
        if (sec) sec.classList.add("aktivs-tab");
    });

    const subTarget = document.querySelector(targetHash);
    if (subTarget && !aktivsId.includes(subTarget.id)) {
        subTarget.scrollIntoView({ behavior: "smooth" });
    } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

const speles = [
    {
        karta: "1. kārta",
        datums: "2026-11-15 | 15:00",
        vieta: "Aizputes stadions",
        rezultats: "3 : 1",
        logo: "rfs-logo.png",
        pretinieks: "RFS"
    },
    {
        karta: "2. kārta",
        datums: "2026-11-22 | 18:00",
        vieta: "Aizputes stadions",
        rezultats: "3 : 0",
        logo: "rigafc-logo.png",
        pretinieks: "Riga FC"
    },
    {
        karta: "3. kārta",
        datums: "2026-11-29 | 16:30",
        vieta: "Aizputes stadions",
        rezultats: "3 : 2",
        logo: "fk-liepaja.png",
        pretinieks: "FK Liepāja"
    }
];

function aizverBilditi() {
    if (!bildeTtt) return;
    bildeTtt.classList.remove("open");
    bildeTtt.setAttribute("aria-hidden", "true");
}

let pasreizejaSpele = 0;
const spelesInfo = document.querySelector(".speles-info");
const spelesRezultats = document.querySelector(".speles-rezultats");

function uzPrieksuBumba() {
    pasreizejaSpele = (pasreizejaSpele + 1) % speles.length;
    paradiSpeli("nakama");
}

const speletajuBildes = document.querySelectorAll(".speletaja-profila-bilde");
speletajuBildes.forEach((image) => {
    image.addEventListener("click", () => {
        if (!bildeTtt || !bildeBilde) return;
        bildeBilde.src = image.src;
        bildeBilde.alt = image.alt;
        bildeTtt.classList.add("open");
        bildeTtt.setAttribute("aria-hidden", "false");
    });
});

function atpakalBumba() {
    pasreizejaSpele = (pasreizejaSpele - 1 + speles.length) % speles.length;
    paradiSpeli("iepriekseja");
}

const tabMap = {
    "#sakums": ["sakums", "sakums-bloki"],
    "#jaunumi": ["jaunumi"],
    "#speles": ["speles"],
    "#komanda": ["komanda"],
    "#uzbruceji": ["komanda"],
    "#aizsargi": ["komanda"],
    "#vartsargi": ["komanda"],
    "#treneri": ["komanda"],
    "#futbols": ["futbols"],
    "#vesture": ["futbols"],
    "#noteikumi": ["futbols"],
    "#inventars": ["futbols"],
    "#par-mums": ["par-mums"],
    "#kontakti": ["kontakti"]
};

function paradiSpeli(virziens) {
    if (!spelesInfo || !spelesRezultats) return;

    const izejasKlase = virziens === "nakama" ? "spele-animacija-pa-kreisi" : "spele-animacija-pa-labi";
    const ieejasKlase = virziens === "nakama" ? "spele-animacija-pa-labi" : "spele-animacija-pa-kreisi";

    spelesInfo.classList.add(izejasKlase);
    spelesRezultats.classList.add(izejasKlase);

    setTimeout(() => {
        const spele = speles[pasreizejaSpele];
        const kartaEl = document.getElementById("speles-karta");
        const datumsEl = document.getElementById("speles-datums");
        const vietaEl = document.getElementById("speles-vieta");
        const rezultatsEl = document.getElementById("rezultats-teksts");
        const pretinieksEl = document.getElementById("pretinieka-nosaukums");
        const pretiniekaLogoEl = document.getElementById("pretinieka-logo");

        if (kartaEl) kartaEl.textContent = spele.karta;
        if (datumsEl) datumsEl.textContent = spele.datums;
        if (vietaEl) vietaEl.textContent = spele.vieta;
        if (rezultatsEl) rezultatsEl.textContent = spele.rezultats;
        if (pretinieksEl) pretinieksEl.textContent = spele.pretinieks;
        if (pretiniekaLogoEl) {
            pretiniekaLogoEl.src = spele.logo;
            pretiniekaLogoEl.alt = spele.pretinieks;
        }
        spelesInfo.style.transition = "none";
        spelesRezultats.style.transition = "none";
        spelesInfo.classList.remove(izejasKlase);
        spelesRezultats.classList.remove(izejasKlase);
        spelesInfo.classList.add(ieejasKlase);
        spelesRezultats.classList.add(ieejasKlase);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                spelesInfo.style.transition = "";
                spelesRezultats.style.transition = "";
                spelesInfo.classList.remove(ieejasKlase);
                spelesRezultats.classList.remove(ieejasKlase);
            });
        });
    }, 200);
}

const nakamaBtn = document.getElementById("nakama-spele");
const ieprieksejaBtn = document.getElementById("iepriekseja-spele");

if (nakamaBtn) nakamaBtn.addEventListener("click", uzPrieksuBumba);
if (ieprieksejaBtn) ieprieksejaBtn.addEventListener("click", atpakalBumba);

if (bildeAizvert) bildeAizvert.addEventListener("click", aizverBilditi);
if (bildeTtt) {
    bildeTtt.addEventListener("click", (event) => {
        if (event.target === bildeTtt) aizverBilditi();
    });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
        const hash = link.getAttribute("href");
        if (tabMap[hash]) {
            e.preventDefault();
            history.pushState(null, "", hash);
            atverSadalu(hash);
        }
    });
});

const spelesJosla = document.querySelector(".speles-josla");
let sakumaX = 0;

if (spelesJosla) {
    spelesJosla.addEventListener("pointerdown", (e) => {
        sakumaX = e.clientX;
        spelesJosla.setPointerCapture(e.pointerId);
    });

    spelesJosla.addEventListener("pointerup", (e) => {
        const starpiba = e.clientX - sakumaX;
        if (starpiba < -50) {
            uzPrieksuBumba();
        } else if (starpiba > 50) {
            atpakalBumba();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") aizverBilditi();
});

window.addEventListener("hashchange", () => {
    atverSadalu(window.location.hash);
});

atverSadalu(window.location.hash || "#sakums");

uzspidiniSadalu();
window.addEventListener("hashchange", uzspidiniSadalu);

document.querySelectorAll('a[href*="#"]').forEach((link) => {
    link.addEventListener("click", () => {
        setTimeout(uzspidiniSadalu, 80);
    });
});