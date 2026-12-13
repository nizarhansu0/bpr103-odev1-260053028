export function sepetiOku() {
  try {
    const kayit = localStorage.getItem("sahilSepet");
    if (!kayit) return [];
    const deger = JSON.parse(kayit);
    return Array.isArray(deger) ? deger : [];
  } catch (hata) {
    console.error("Sepet verisi bozuk veya okunamiyor:", hata);
    return [];
  }
}

export function sepetiKaydet(sepet) {
  try {
    localStorage.setItem("sahilSepet", JSON.stringify(sepet));
  } catch (hata) {
    console.error("Sepet kaydedilirken hata olustu:", hata);
  }
}

export function filtreyiOku() {
  try {
    return localStorage.getItem("sahilKategori") || "Tümü";
  } catch (hata) {
    console.error("Kategori tercihi okunurken hata olustu:", hata);
    return "Tümü";
  }
}

export function filtreyiKaydet(kategori) {
  try {
    localStorage.setItem("sahilKategori", kategori);
  } catch (hata) {
    console.error("Kategori tercihi kaydedilirken hata olustu:", hata);
  }
}
