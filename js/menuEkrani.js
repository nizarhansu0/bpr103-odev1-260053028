import { sepetToplami } from "./sepet.js";

export function urunKartiniOlustur(urun) {
  const kart = document.createElement("article");
  kart.classList.add("urun-karti");

  const gorsel = document.createElement("img");
  gorsel.src = urun.gorsel;
  gorsel.alt = urun.ad;

  if (urun.yeni) {
    const yeniEtiket = document.createElement("span");
    yeniEtiket.classList.add("etiket", "yeni-etiket");
    yeniEtiket.textContent = "Yeni";
    kart.append(yeniEtiket);
  }

  const bilgi = document.createElement("div");
  bilgi.classList.add("urun-bilgisi");
  const ad = document.createElement("h2");
  ad.textContent = urun.ad;
  const aciklama = document.createElement("p");
  aciklama.textContent = urun.aciklama;
  const fiyat = document.createElement("p");
  fiyat.classList.add("urun-fiyat");
  fiyat.textContent = `${urun.fiyat} TL`;
  bilgi.append(ad);
  if (urun.vejetaryen) {
    const vejetaryenEtiket = document.createElement("span");
    vejetaryenEtiket.classList.add("etiket");
    vejetaryenEtiket.textContent = "Vejetaryen";
    bilgi.append(vejetaryenEtiket);
  }
  bilgi.append(aciklama, fiyat);

  const ekleButonu = document.createElement("button");
  ekleButonu.type = "button";
  ekleButonu.classList.add("sepete-ekle");
  ekleButonu.dataset.id = String(urun.id);
  ekleButonu.textContent = "Sepete ekle";
  bilgi.append(ekleButonu);

  kart.append(gorsel, bilgi);
  return kart;
}

export function menuKartlariniCiz(menu, urunListesiKutusu) {
  urunListesiKutusu.replaceChildren();
  menu.forEach((urun) => {
    urunListesiKutusu.append(urunKartiniOlustur(urun));
  });
}

export function filtreButonlariniCiz(kategoriler, seciliKategori, kutu) {
  kutu.replaceChildren();
  kategoriler.forEach((kategori) => {
    const buton = document.createElement("button");
    buton.type = "button";
    buton.dataset.kategori = kategori;
    buton.textContent = kategori;
    if (kategori === seciliKategori) buton.classList.add("secili");
    kutu.append(buton);
  });
}

export function ozetSatiriniCiz(gosterilenUrunler, kutu) {
  if (gosterilenUrunler.length === 0) {
    kutu.textContent = "0 ürün gösteriliyor";
    return;
  }
  let enUcuz = gosterilenUrunler[0];
  for (let i = 1; i < gosterilenUrunler.length; i += 1) {
    if (gosterilenUrunler[i].fiyat < enUcuz.fiyat) enUcuz = gosterilenUrunler[i];
  }
  kutu.textContent = `${gosterilenUrunler.length} ürün gösteriliyor · En uygun: ${enUcuz.ad} (${enUcuz.fiyat} TL)`;
}

export function sepetiCiz(sepet, menu, satirKutu, toplamKutu) {
  satirKutu.replaceChildren();
  if (sepet.length === 0) {
    const bos = document.createElement("p");
    bos.textContent = "Sepetiniz boş.";
    satirKutu.append(bos);
  } else {
    sepet.forEach((satir) => {
      const urun = menu.find((oge) => oge.id === satir.id);
      if (!urun) return;
      const satirElement = document.createElement("article");
      satirElement.classList.add("sepet-satiri");

      const baslik = document.createElement("div");
      baslik.classList.add("sepet-satiri-baslik");
      const ad = document.createElement("strong");
      ad.textContent = urun.ad;
      const toplam = document.createElement("span");
      toplam.textContent = `${urun.fiyat * satir.adet} TL`;
      baslik.append(ad, toplam);

      const islem = document.createElement("div");
      islem.classList.add("sepet-satiri-islem");
      const adetGrubu = document.createElement("div");
      const azalt = document.createElement("button");
      azalt.type = "button";
      azalt.classList.add("adet-buton");
      azalt.dataset.islem = "azalt";
      azalt.dataset.id = String(urun.id);
      azalt.textContent = "−";
      const adet = document.createElement("span");
      adet.textContent = ` Adet: ${satir.adet} `;
      const arttir = document.createElement("button");
      arttir.type = "button";
      arttir.classList.add("adet-buton");
      arttir.dataset.islem = "arttir";
      arttir.dataset.id = String(urun.id);
      arttir.textContent = "+";
      adetGrubu.append(azalt, adet, arttir);

      const cikar = document.createElement("button");
      cikar.type = "button";
      cikar.classList.add("cikar-buton");
      cikar.dataset.islem = "cikar";
      cikar.dataset.id = String(urun.id);
      cikar.textContent = "Çıkar";
      islem.append(adetGrubu, cikar);

      satirElement.append(baslik, islem);
      satirKutu.append(satirElement);
    });
  }

  const toplam = sepetToplami(sepet, menu);
  toplamKutu.replaceChildren();
  const adetMetni = document.createElement("p");
  adetMetni.textContent = `Toplam ürün adedi: ${toplam.adet}`;
  const tutarMetni = document.createElement("p");
  tutarMetni.textContent = `Toplam tutar: ${toplam.tutar} TL`;
  toplamKutu.append(adetMetni, tutarMetni);
}
