import { ortakArayuzuHazirla, sepetAdediGuncelle } from "./ortak.js";
import { menu } from "./menuVerisi.js";
import { sepetiOku, sepetiKaydet, filtreyiOku, filtreyiKaydet } from "./depolama.js";
import { sepeteEkle, adetArtir, adetAzalt, urunuCikar } from "./sepet.js";
import { filtreButonlariniCiz, menuKartlariniCiz, ozetSatiriniCiz, sepetiCiz } from "./menuEkrani.js";

ortakArayuzuHazirla();

const urunListesiKutusu = document.querySelector(".urun-listesi");
const kategoriKutu = document.querySelector(".kategori-filtreleri");
const vejetaryenButonu = document.querySelector(".vejetaryen-butonu");
const aramaKutusu = document.querySelector("#menu-aramasi");
const ozetKutu = document.querySelector(".menu-ozeti");
const sepetSatirKutu = document.querySelector(".sepet-satirlari");
const sepetToplamKutu = document.querySelector(".sepet-toplam");
const sepetUyari = document.querySelector(".sepet-uyari");
const sepetiBosaltButonu = document.querySelector(".sepeti-bosalt-buton");

let sepet = sepetiOku();
let seciliKategori = filtreyiOku();
let vejetaryenMi = false;
let aramaMetni = "";

const kategoriler = ["Tümü", ...new Set(menu.map((urun) => urun.kategori).map((kategori) => {
  if (kategori === "kahve") return "Kahve";
  if (kategori === "soguk-icecek") return "Soğuk içecek";
  if (kategori === "tatli") return "Tatlı";
  return "Atıştırmalık";
}))];

function kategoriAnahtariniGetir(gorunenAd) {
  if (gorunenAd === "Kahve") return "kahve";
  if (gorunenAd === "Soğuk içecek") return "soguk-icecek";
  if (gorunenAd === "Tatlı") return "tatli";
  if (gorunenAd === "Atıştırmalık") return "atistirmalik";
  return "Tümü";
}

function listeyiGuncelle() {
  const kategoriAnahtari = kategoriAnahtariniGetir(seciliKategori);
  const aranan = aramaMetni.toLocaleLowerCase("tr");
  const gosterilen = menu.filter((urun) => {
    const kategoriGecerli = kategoriAnahtari === "Tümü" || urun.kategori === kategoriAnahtari;
    const vejetaryenGecerli = !vejetaryenMi || urun.vejetaryen;
    const aramaGecerli = urun.ad.toLocaleLowerCase("tr").includes(aranan) || urun.aciklama.toLocaleLowerCase("tr").includes(aranan);
    return kategoriGecerli && vejetaryenGecerli && aramaGecerli;
  });

  urunListesiKutusu.replaceChildren();
  if (gosterilen.length === 0) {
    const bosMesaj = document.createElement("p");
    bosMesaj.textContent = "Aradığınız özelliklerde ürün bulunamadı.";
    urunListesiKutusu.append(bosMesaj);
  } else {
    menuKartlariniCiz(gosterilen, urunListesiKutusu);
  }
  ozetSatiriniCiz(gosterilen, ozetKutu);
}

filtreButonlariniCiz(kategoriler, seciliKategori, kategoriKutu);
listeyiGuncelle();
sepetiCiz(sepet, menu, sepetSatirKutu, sepetToplamKutu);

kategoriKutu.addEventListener("click", (olay) => {
  const buton = olay.target.closest("button");
  if (!buton) return;
  seciliKategori = buton.dataset.kategori;
  filtreyiKaydet(seciliKategori);
  filtreButonlariniCiz(kategoriler, seciliKategori, kategoriKutu);
  listeyiGuncelle();
});

vejetaryenButonu.addEventListener("click", () => {
  vejetaryenMi = !vejetaryenMi;
  vejetaryenButonu.classList.toggle("secili", vejetaryenMi);
  vejetaryenButonu.setAttribute("aria-pressed", String(vejetaryenMi));
  listeyiGuncelle();
});

aramaKutusu.addEventListener("input", () => {
  aramaMetni = aramaKutusu.value;
  listeyiGuncelle();
});

urunListesiKutusu.addEventListener("click", (olay) => {
  const buton = olay.target.closest(".sepete-ekle");
  if (!buton) return;
  const urunId = Number(buton.dataset.id);
  const mevcut = sepet.find((satir) => satir.id === urunId);
  if (mevcut && mevcut.adet >= 10) {
    sepetUyari.textContent = "Bir üründen en fazla 10 adet ekleyebilirsiniz.";
    return;
  }
  sepet = sepeteEkle(sepet, urunId);
  sepetUyari.textContent = "";
  sepetiKaydet(sepet);
  sepetiCiz(sepet, menu, sepetSatirKutu, sepetToplamKutu);
  sepetAdediGuncelle();
});

sepetSatirKutu.addEventListener("click", (olay) => {
  const buton = olay.target.closest("button[data-islem]");
  if (!buton) return;
  const urunId = Number(buton.dataset.id);
  if (buton.dataset.islem === "arttir") {
    const mevcut = sepet.find((satir) => satir.id === urunId);
    if (mevcut && mevcut.adet >= 10) {
      sepetUyari.textContent = "Bir üründen en fazla 10 adet ekleyebilirsiniz.";
      return;
    }
    sepet = adetArtir(sepet, urunId);
  } else if (buton.dataset.islem === "azalt") {
    sepet = adetAzalt(sepet, urunId);
  } else if (buton.dataset.islem === "cikar") {
    sepet = urunuCikar(sepet, urunId);
  }
  sepetUyari.textContent = "";
  sepetiKaydet(sepet);
  sepetiCiz(sepet, menu, sepetSatirKutu, sepetToplamKutu);
  sepetAdediGuncelle();
});

sepetiBosaltButonu.addEventListener("click", () => {
  sepet = [];
  sepetUyari.textContent = "";
  sepetiKaydet(sepet);
  sepetiCiz(sepet, menu, sepetSatirKutu, sepetToplamKutu);
  sepetAdediGuncelle();
});
