/** Lesson mark rules for middle and high school. Shared by the page, the build and the tests. */
import { SCALE, goster } from "../takdir-tesekkur-hesaplama/belge.js";

/** Shares of the written, listening and speaking parts, from the MEB directive of October 2023. */
export const PAYLAR = { dil: [50, 25, 25], edebiyat: [70, 15, 15] };

const ort = (list) => list.reduce((t, x) => t + x, 0) / list.length;
/** Four decimals, cut as the regulations say. The tiny nudge undoes floating point, not a real fraction. */
const kes = (v) => Math.floor(v + 1e-6);

/** A mark without its trailing zeros: 83,75 and 49,6666. */
export const yaz = (v) => goster(v, 4).replace(/,?0+$/, "") || "0";

/** A language exam mark from its three parts; null while one is missing. */
export function sinavPuani([yazili, dinleme, konusma], tur) {
  const p = PAYLAR[tur];
  if ([yazili, dinleme, konusma].includes(null)) return null;
  return kes((yazili * p[0] + dinleme * p[1] + konusma * p[2]) / 100);
}

/**
 * The term mark. `sinavlar` are the exam marks, `diger` the participation or performance marks.
 * Middle school (article 27): exams one share each, project and participation one share together, halves round up.
 * High school (article 51): the plain mean of everything.
 */
export function donem(kademe, sinavlar, diger, proje) {
  if (!sinavlar.length && !diger.length && proje === null) return null;
  if (kademe === "lise") {
    const ham = kes(ort([...sinavlar, ...diger, ...(proje === null ? [] : [proje])]));
    return { ham, puan: ham };
  }
  const parca = [...(proje === null ? [] : [proje]), ...(diger.length ? [ort(diger)] : [])];
  const ham = kes(ort([...sinavlar, ...(parca.length ? [ort(parca)] : [])]));
  return { ham, puan: Math.floor((ham + SCALE / 2) / SCALE) * SCALE };
}

/** The lowest whole mark that reaches `hedef` when every missing mark is the same; null when 100 is not enough. */
export function gerekli(hesap, hedef) {
  for (let p = 0; p <= 100; p++) if (hesap(p * SCALE).puan >= hedef * SCALE) return p;
  return null;
}

/** The year mark, and whether the lesson is passed. `turkce` raises the middle school limit to 70. */
export function yilSonu(kademe, bir, iki, turkce = false) {
  const ham = kes((bir + iki) / 2);
  const puan = kademe === "ortaokul" ? Math.floor((ham + SCALE / 2) / SCALE) * SCALE : ham;
  const sinir = (kademe === "ortaokul" && turkce ? 70 : 50) * SCALE;
  const ikinciyle = kademe === "lise" && puan < sinir && iki >= 70 * SCALE;
  return { puan, gecti: puan >= sinir || ikinciyle, ikinciyle };
}

/** The second term mark that is enough to pass; null when 100 is not enough. */
export function ikinciGerekli(kademe, bir, turkce = false) {
  for (let p = 0; p <= 100 * SCALE; p += kademe === "ortaokul" ? SCALE : SCALE / 100) if (yilSonu(kademe, bir, p, turkce).gecti) return p;
  return null;
}
