import { ortakArayuzuHazirla } from "./ortak.js";
import { menu } from "./menuVerisi.js";

ortakArayuzuHazirla();

const acilisSaati = 8;
const kapanisSaati = 23;
const rozet = document.querySelector(".aciklik-rozeti");
const simdi = new Date();

if (simdi.getHours() >= acilisSaati && simdi.getHours() < kapanisSaati) {
  rozet.textContent = "Şu an açığız";
  rozet.classList.add("rozet-acik");
} else {
  rozet.textContent = `Şu an kapalıyız · ${String(acilisSaati).padStart(2, "0")}.00'de açılıyoruz`;
  rozet.classList.add("rozet-kapali");
}

let oncekiUrunId = null;
function oneriyiDegistir() {
  let rastgeleUrun = menu[Math.floor(Math.random() * menu.length)];
  while (rastgeleUrun.id === oncekiUrunId) {
    rastgeleUrun = menu[Math.floor(Math.random() * menu.length)];
  }
  oncekiUrunId = rastgeleUrun.id;

  document.querySelector(".gunun-gorseli").src = rastgeleUrun.gorsel;
  document.querySelector(".gunun-gorseli").alt = rastgeleUrun.ad;
  document.querySelector(".gunun-adi").textContent = rastgeleUrun.ad;
  document.querySelector(".gunun-aciklama").textContent = rastgeleUrun.aciklama;
  document.querySelector(".gunun-fiyat").textContent = `${rastgeleUrun.fiyat} TL`;
}

oneriyiDegistir();
document.querySelector(".baska-oneri").addEventListener("click", oneriyiDegistir);

const oneCikanKutusu = document.querySelector(".one-cikan-listesi");
menu.filter((urun) => urun.yeni).forEach((urun) => {
  const kart = document.createElement("article");
  kart.classList.add("one-cikan-kart");
  const gorsel = document.createElement("img");
  gorsel.src = urun.gorsel;
  gorsel.alt = urun.ad;
  const ad = document.createElement("h3");
  ad.textContent = urun.ad;
  const aciklama = document.createElement("p");
  aciklama.textContent = urun.aciklama;
  const fiyat = document.createElement("p");
  fiyat.textContent = `${urun.fiyat} TL`;
  kart.append(gorsel, ad, aciklama, fiyat);
  oneCikanKutusu.append(kart);
});
