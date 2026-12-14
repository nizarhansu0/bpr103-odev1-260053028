export function sepeteEkle(sepet, urunId) {
  const mevcut = sepet.find((satir) => satir.id === urunId);
  if (mevcut && mevcut.adet >= 10) return [...sepet];
  if (mevcut) {
    return sepet.map((satir) => satir.id === urunId ? { ...satir, adet: satir.adet + 1 } : { ...satir });
  }
  return [...sepet, { id: urunId, adet: 1 }];
}

export function adetArtir(sepet, urunId) {
  return sepet.map((satir) => {
    if (satir.id !== urunId) return { ...satir };
    if (satir.adet >= 10) return { ...satir };
    return { ...satir, adet: satir.adet + 1 };
  });
}

export function adetAzalt(sepet, urunId) {
  return sepet
    .map((satir) => satir.id === urunId ? { ...satir, adet: satir.adet - 1 } : { ...satir })
    .filter((satir) => satir.adet > 0);
}

export function urunuCikar(sepet, urunId) {
  return sepet.filter((satir) => satir.id !== urunId).map((satir) => ({ ...satir }));
}

export function sepetToplami(sepet, menu) {
  let adet = 0;
  let tutar = 0;
  sepet.forEach((satir) => {
    const urun = menu.find((oge) => oge.id === satir.id);
    if (urun) {
      adet += satir.adet;
      tutar += urun.fiyat * satir.adet;
    }
  });
  return { adet, tutar };
}
