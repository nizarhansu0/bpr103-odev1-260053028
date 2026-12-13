export const kimlikSatiri = "BPR103 Ödev 1 | Nezar Han Sarac | 260053028";

export function ilkIslem() {
  console.log(kimlikSatiri);
}

export function sepetAdediOku() {
  try {
    const kayit = localStorage.getItem("sahilSepet");
    if (!kayit) return 0;
    const sepet = JSON.parse(kayit);
    if (!Array.isArray(sepet)) return 0;
    return sepet.reduce((toplam, satir) => toplam + (Number(satir.adet) || 0), 0);
  } catch (hata) {
    console.error("Sepet bilgisi okunurken hata olustu:", hata);
    return 0;
  }
}

export function sepetAdediGuncelle() {
  document.querySelectorAll(".sepet-adedi").forEach((etiket) => {
    etiket.textContent = String(sepetAdediOku());
  });
}

export function ortakArayuzuHazirla() {
  ilkIslem();
  const vucut = document.body;
  const temaButonu = document.querySelector(".tema-butonu");
  const mobilButon = document.querySelector(".mobil-menu-butonu");
  const nav = document.querySelector(".ana-nav");

  try {
    const kayitliTema = localStorage.getItem("sahilTema");
    if (kayitliTema === "koyu") vucut.classList.add("koyu");
  } catch (hata) {
    console.error("Tema tercihi okunurken hata olustu:", hata);
  }

  if (temaButonu) {
    temaButonu.textContent = vucut.classList.contains("koyu") ? "Açık tema" : "Koyu tema";
    temaButonu.addEventListener("click", () => {
      vucut.classList.toggle("koyu");
      const koyuMi = vucut.classList.contains("koyu");
      temaButonu.textContent = koyuMi ? "Açık tema" : "Koyu tema";
      try {
        localStorage.setItem("sahilTema", koyuMi ? "koyu" : "acik");
      } catch (hata) {
        console.error("Tema tercihi kaydedilirken hata olustu:", hata);
      }
    });
  }

  if (mobilButon && nav) {
    mobilButon.addEventListener("click", () => {
      const acikMi = nav.classList.toggle("acik");
      mobilButon.setAttribute("aria-expanded", String(acikMi));
    });
  }

  sepetAdediGuncelle();
}
