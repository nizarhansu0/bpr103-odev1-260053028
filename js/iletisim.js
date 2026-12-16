import { ortakArayuzuHazirla } from "./ortak.js";

ortakArayuzuHazirla();

const form = document.querySelector(".rezervasyon-formu");
const adSoyad = document.querySelector("#ad-soyad");
const eposta = document.querySelector("#eposta");
const tarih = document.querySelector("#tarih");
const kisiSayisi = document.querySelector("#kisi-sayisi");
const not = document.querySelector("#not");
const onay = document.querySelector("#onay");
const hataListesi = document.querySelector(".form-hatalari");
const notSayaci = document.querySelector(".not-sayaci");
const basariMesaji = document.querySelector(".basari-mesaji");
const talepListesi = document.querySelector(".talep-listesi");

tarih.min = new Date().toLocaleDateString("en-CA");

function talepleriOku() {
  try {
    const kayit = localStorage.getItem("sahilTalepler");
    if (!kayit) return [];
    const talepler = JSON.parse(kayit);
    return Array.isArray(talepler) ? talepler : [];
  } catch (hata) {
    console.error("Rezervasyon talepleri okunurken hata olustu:", hata);
    return [];
  }
}

function talepleriKaydet(talepler) {
  try {
    localStorage.setItem("sahilTalepler", JSON.stringify(talepler));
  } catch (hata) {
    console.error("Rezervasyon talepleri kaydedilirken hata olustu:", hata);
  }
}

function talepleriCiz() {
  const talepler = talepleriOku();
  talepListesi.replaceChildren();
  talepler.slice(0, 5).forEach((talep) => {
    const kart = document.createElement("article");
    kart.classList.add("talep-karti");
    const tarihMetni = document.createElement("p");
    tarihMetni.textContent = `Tarih: ${talep.tarih}`;
    const kisiMetni = document.createElement("p");
    kisiMetni.textContent = `Kişi sayısı: ${talep.kisiSayisi}`;
    const adMetni = document.createElement("p");
    adMetni.textContent = `Ad Soyad: ${talep.adSoyad}`;
    kart.append(tarihMetni, kisiMetni, adMetni);
    if (talep.not) {
      const notMetni = document.createElement("p");
      notMetni.textContent = `Not: ${talep.not}`;
      kart.append(notMetni);
    }
    const iptalButonu = document.createElement("button");
    iptalButonu.type = "button";
    iptalButonu.classList.add("talepleri-iptal");
    iptalButonu.dataset.id = String(talep.id);
    iptalButonu.textContent = "İptal et";
    kart.append(iptalButonu);
    talepListesi.append(kart);
  });
}

not.addEventListener("input", () => {
  const uzunluk = not.value.length;
  notSayaci.textContent = `${uzunluk} / 200`;
  notSayaci.classList.toggle("hatali", uzunluk > 200);
});

form.addEventListener("submit", (olay) => {
  olay.preventDefault();
  hataListesi.replaceChildren();

  const alanlar = [adSoyad, eposta, tarih, kisiSayisi, not, onay];
  alanlar.forEach((alan) => alan.classList.remove("hatali"));
  const hatalar = [];

  const adDegeri = adSoyad.value.trim();
  const adParcalari = adDegeri.split(/\s+/).filter((parca) => parca.length > 0);
  if (adDegeri.length < 5 || adParcalari.length < 2) {
    hatalar.push("Ad Soyad en az 5 karakter olmalı ve ad ile soyad içermelidir.");
    adSoyad.classList.add("hatali");
  }

  const epostaDegeri = eposta.value.trim();
  if (!epostaDegeri.includes("@") || !epostaDegeri.includes(".")) {
    hatalar.push("Geçerli bir e-posta adresi giriniz.");
    eposta.classList.add("hatali");
  }

  const tarihDegeri = tarih.value.trim();
  const bugun = new Date().toLocaleDateString("en-CA");
  if (!tarihDegeri) {
    hatalar.push("Rezervasyon tarihi boş bırakılamaz.");
    tarih.classList.add("hatali");
  } else if (tarihDegeri < bugun) {
    hatalar.push("Rezervasyon tarihi bugünden önce olamaz.");
    tarih.classList.add("hatali");
  }

  const kisiDegeri = Number(kisiSayisi.value);
  if (!Number.isInteger(kisiDegeri) || kisiDegeri < 1 || kisiDegeri > 12) {
    hatalar.push("Kişi sayısı 1 ile 12 arasında bir tam sayı olmalıdır.");
    kisiSayisi.classList.add("hatali");
  }

  const notDegeri = not.value.trim();
  if (notDegeri.length > 200) {
    hatalar.push("Not alanı en fazla 200 karakter olabilir.");
    not.classList.add("hatali");
  }

  if (!onay.checked) {
    hatalar.push("Kişisel veri kullanım onayı işaretlenmelidir.");
    onay.classList.add("hatali");
  }

  if (hatalar.length > 0) {
    hatalar.forEach((hata) => {
      const oge = document.createElement("li");
      oge.textContent = hata;
      hataListesi.append(oge);
    });
    basariMesaji.textContent = "";
    return;
  }

  const talep = {
    id: Date.now(),
    adSoyad: adDegeri,
    eposta: epostaDegeri,
    tarih: tarihDegeri,
    kisiSayisi: kisiDegeri,
    not: notDegeri
  };
  const talepler = talepleriOku();
  talepleriKaydet([talep, ...talepler].slice(0, 5));

  basariMesaji.textContent = `Sayın ${adDegeri}, ${tarihDegeri} tarihi için ${kisiDegeri} kişilik masa talebiniz alındı.`;
  form.reset();
  notSayaci.textContent = "0 / 200";
  notSayaci.classList.remove("hatali");
  hataListesi.replaceChildren();
  talepleriCiz();
});

talepListesi.addEventListener("click", (olay) => {
  const buton = olay.target.closest(".talepleri-iptal");
  if (!buton) return;
  const id = Number(buton.dataset.id);
  const yeniTalepler = talepleriOku().filter((talep) => talep.id !== id);
  talepleriKaydet(yeniTalepler);
  talepleriCiz();
});

talepleriCiz();
