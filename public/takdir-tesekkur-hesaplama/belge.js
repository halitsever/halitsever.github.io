/** Takdir and teşekkür rules and weekly lesson hours. Shared by the page, the build and the tests. */

/** Marks are kept as whole ten-thousandths, so 84.99 and 85 never blur through floating point. */
export const SCALE = 10000;

/** Weekly hours per grade, from the MEB schedules in force in 2026-2027. Guidance hours carry no mark and are left out. */
export const OKULLAR = {
  ortaokul: {
    ad: "Ortaokul",
    kademe: "ortaokul",
    siniflar: [5, 6, 7, 8],
    dersler: [
      ["Türkçe", 6, 6, 5, 5],
      ["Matematik", 5, 5, 5, 5],
      ["Fen Bilimleri", 4, 4, 4, 4],
      ["Sosyal Bilgiler", 3, 3, 3, 0],
      ["T.C. İnkılap Tarihi ve Atatürkçülük", 0, 0, 0, 2],
      ["Yabancı Dil", 3, 3, 4, 4],
      ["Din Kültürü ve Ahlak Bilgisi", 2, 2, 2, 2],
      ["Görsel Sanatlar", 1, 1, 1, 1],
      ["Müzik", 1, 1, 1, 1],
      ["Beden Eğitimi ve Spor", 2, 2, 2, 2],
      ["Teknoloji ve Tasarım", 0, 0, 2, 2],
      ["Bilişim Teknolojileri ve Yazılım", 2, 2, 0, 0],
    ],
  },
  iho: {
    ad: "İmam hatip ortaokulu",
    kademe: "ortaokul",
    siniflar: [5, 6, 7, 8],
    dersler: [
      ["Türkçe", 6, 6, 5, 5],
      ["Matematik", 5, 5, 5, 5],
      ["Fen Bilimleri", 4, 4, 4, 4],
      ["Sosyal Bilgiler", 3, 3, 3, 0],
      ["T.C. İnkılap Tarihi ve Atatürkçülük", 0, 0, 0, 2],
      ["Yabancı Dil", 3, 3, 4, 4],
      ["Din Kültürü ve Ahlak Bilgisi", 2, 2, 2, 2],
      ["Görsel Sanatlar", 1, 1, 1, 1],
      ["Müzik", 1, 1, 1, 1],
      ["Beden Eğitimi ve Spor", 2, 1, 1, 1],
      ["Teknoloji ve Tasarım", 0, 0, 1, 2],
      ["Bilişim Teknolojileri ve Yazılım", 1, 1, 0, 0],
      ["Kur'an-ı Kerim", 2, 2, 2, 2],
      ["Arapça", 2, 2, 2, 2],
      ["Peygamberimizin Hayatı", 2, 2, 2, 2],
      ["Temel Dinî Bilgiler", 0, 1, 1, 0],
    ],
  },
  anadolu: {
    ad: "Anadolu lisesi",
    kademe: "lise",
    siniflar: [9, 10, 11, 12],
    dersler: [
      ["Türk Dili ve Edebiyatı", 5, 5, 5, 5],
      ["Din Kültürü ve Ahlak Bilgisi", 2, 2, 2, 2],
      ["Tarih", 2, 2, 2, 0],
      ["T.C. İnkılap Tarihi ve Atatürkçülük", 0, 0, 0, 2],
      ["Coğrafya", 2, 2, 0, 0],
      ["Matematik", 6, 6, 0, 0],
      ["Fizik", 2, 2, 0, 0],
      ["Kimya", 2, 2, 0, 0],
      ["Biyoloji", 2, 2, 0, 0],
      ["Felsefe", 0, 2, 2, 0],
      ["Birinci Yabancı Dil", 4, 4, 4, 4],
      ["Beden Eğitimi ve Spor", 2, 2, 2, 0],
      ["Görsel Sanatlar / Müzik", 2, 2, 2, 0],
      ["Beden Eğitimi / Görsel Sanatlar / Müzik", 0, 0, 0, 2],
      ["Sağlık Bilgisi ve Trafik Kültürü", 1, 0, 0, 0],
    ],
  },
  aihl: {
    ad: "Anadolu imam hatip lisesi",
    kademe: "lise",
    siniflar: [9, 10, 11, 12],
    dersler: [
      ["Türk Dili ve Edebiyatı", 5, 5, 5, 5],
      ["Tarih", 2, 2, 2, 0],
      ["T.C. İnkılap Tarihi ve Atatürkçülük", 0, 0, 0, 2],
      ["Coğrafya", 2, 2, 0, 0],
      ["Matematik", 6, 6, 0, 0],
      ["Fizik", 2, 2, 0, 0],
      ["Kimya", 2, 2, 0, 0],
      ["Biyoloji", 2, 2, 0, 0],
      ["Felsefe", 0, 2, 2, 0],
      ["Yabancı Dil", 5, 2, 2, 2],
      ["Beden Eğitimi / Görsel Sanatlar / Müzik", 2, 1, 1, 0],
      ["Sağlık Bilgisi ve Trafik Kültürü", 1, 0, 0, 0],
      ["Arapça", 4, 3, 0, 0],
      ["Kur'an-ı Kerim", 5, 4, 4, 3],
      ["Mesleki Arapça", 0, 0, 3, 2],
      ["Temel Dinî Bilgiler", 1, 0, 0, 0],
      ["Siyer", 0, 2, 0, 0],
      ["Fıkıh", 0, 2, 0, 0],
      ["Tefsir", 0, 0, 2, 0],
      ["Dinler Tarihi", 0, 0, 0, 1],
      ["Hadis", 0, 2, 0, 0],
      ["Akaid", 0, 0, 1, 0],
      ["Kelam", 0, 0, 0, 2],
      ["Hitabet ve Mesleki Uygulama", 0, 0, 2, 0],
      ["İslam Kültür ve Medeniyeti", 0, 0, 0, 2],
      ["Osmanlı Türkçesi", 0, 1, 0, 0],
    ],
  },
};

export function dersListesi(okul, sinif) {
  const o = OKULLAR[okul];
  const i = o.siniflar.indexOf(sinif);
  return o.dersler.filter((d) => d[i + 1] > 0).map((d) => ({ ad: d[0], saat: d[i + 1] }));
}

/** Reads "85", "84,5" or "84.5"; null when it is not a mark between 0 and 100 with at most four decimals. */
export function puanOku(text) {
  const m = /^(\d{1,3})(?:[.,](\d{1,4}))?$/.exec(String(text).trim());
  if (!m) return null;
  const v = Number(m[1]) * SCALE + Number((m[2] ?? "").padEnd(4, "0"));
  return v <= 100 * SCALE ? v : null;
}

/** Cut, not rounded: 84,996 shown as 85,00 would contradict the teşekkür next to it. */
export function goster(v, basamak = 2) {
  const cut = Math.floor(v + 1e-9);
  const whole = Math.floor(cut / SCALE);
  const rest = String(cut % SCALE).padStart(4, "0").slice(0, basamak);
  return basamak ? `${whole},${rest}` : String(whole);
}

const TAKDIR = 85 * SCALE;
const TESEKKUR = 70 * SCALE;

/** The lowest mark each lesson needs before any certificate is given. */
export const baraj = (kademe, ad) => (kademe === "ortaokul" && /^türkçe$/i.test(ad.trim()) ? 70 : 50) * SCALE;

/**
 * `dersler` is a list of { ad, saat, puan }, where puan is scaled or null when still unknown.
 * `engel` is true when a discipline or attendance rule already rules the certificate out.
 */
export function belge(dersler, kademe, engel = false) {
  const dolu = dersler.filter((d) => d.puan !== null);
  const saat = dolu.reduce((t, d) => t + d.saat, 0);
  if (!saat) return null;
  const toplam = dolu.reduce((t, d) => t + d.saat * d.puan, 0);
  const ortalama = toplam / saat;
  const kalan = dolu.filter((d) => d.puan < baraj(kademe, d.ad));
  // Compared as whole products, so a mean of exactly 85 always counts.
  const puanla = toplam >= TAKDIR * saat ? "takdir" : toplam >= TESEKKUR * saat ? "tesekkur" : "yok";
  return { ortalama, toplam, saat, bos: dersler.length - dolu.length, kalan, puanla, sonuc: engel || kalan.length ? "yok" : puanla };
}

/** What is still missing for `hedef` (70 or 85): the mean needed in the empty lessons, or how far each filled lesson must rise. */
export function gereken(dersler, hedef) {
  const h = hedef * SCALE;
  const tumSaat = dersler.reduce((t, d) => t + d.saat, 0);
  const dolu = dersler.filter((d) => d.puan !== null);
  const toplam = dolu.reduce((t, d) => t + d.saat * d.puan, 0);
  const acik = h * tumSaat - toplam;
  if (acik <= 0) return { tamam: true };
  const bosSaat = tumSaat - dolu.reduce((t, d) => t + d.saat, 0);
  if (bosSaat) {
    const ort = Math.ceil(acik / bosSaat);
    return ort <= 100 * SCALE ? { bosOrtalama: ort } : { imkansiz: true };
  }
  const tek = dolu
    .map((d) => ({ ad: d.ad, yeni: d.puan + Math.ceil(acik / d.saat), artis: Math.ceil(acik / d.saat) }))
    .filter((d) => d.yeni <= 100 * SCALE)
    .sort((a, b) => a.artis - b.artis);
  return { acik, tek };
}

const ort = (list) => list.reduce((t, x) => t + x, 0) / list.length;

/** Middle school: exams count one each, project and participation share the third part, and halves round up (article 27). */
export function donemOrtaokul(sinavlar, katilim, proje) {
  if (sinavlar.length !== 2 || !katilim.length) return null;
  const uc = proje.length ? (ort(proje) + ort(katilim)) / 2 : ort(katilim);
  const ham = Math.floor((sinavlar[0] + sinavlar[1] + uc) / 3 + 1e-6);
  return { ham, puan: Math.floor((ham + SCALE / 2) / SCALE) * SCALE };
}

/** High school: the plain mean of every exam, performance and project mark, to four decimals (article 51). */
export function donemLise(puanlar) {
  if (!puanlar.length) return null;
  const ham = Math.floor(ort(puanlar) + 1e-6);
  return { ham, puan: ham };
}

const kacir = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** One lesson row. The build prints the first grade with it, so the table is there before any script runs. */
export function satir(d, secmeli = false) {
  const ad = secmeli
    ? `<input class="ad" type="text" value="${kacir(d.ad)}" aria-label="Dersin adı" maxlength="60">`
    : kacir(d.ad);
  return `<tr${secmeli ? ' class="secmeli"' : ""} data-ad="${kacir(d.ad)}"><th scope="row">${ad}</th><td><input class="saat" type="number" min="1" max="24" step="1" inputmode="numeric" value="${d.saat}" aria-label="${kacir(d.ad)} haftalık ders saati"></td><td><input class="puan" type="text" inputmode="decimal" autocomplete="off" value="${kacir(d.yazi ?? "")}" aria-label="${kacir(d.ad)} dönem puanı"></td><td><button class="sil" type="button" aria-label="${kacir(d.ad)} dersini çıkar">&times;</button></td></tr>`;
}
