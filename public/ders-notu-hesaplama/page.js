/** Wires the lesson mark page. Marks are kept only in this browser. */
import { SCALE, puanOku, goster } from "../takdir-tesekkur-hesaplama/belge.js";
import { PAYLAR, yaz, sinavPuani, donem, gerekli, yilSonu, ikinciGerekli } from "./not.js";

const $ = (id) => document.getElementById(id);
const KEY = "projects.ders-notu";
const kutular = [...document.querySelectorAll("main input")];
/** The language exam type of each lesson choice; an ordinary lesson has a single written mark. */
const DIL = { ders: null, turkce: "dil", dil: "dil", edebiyat: "edebiyat" };
let kademe = "ortaokul";

const oku = (id) => ($(id).value.trim() ? puanOku($(id).value) : null);
const liste = (el, notlar) => {
  el.innerHTML = notlar.map((t) => `<li>${t}</li>`).join("");
};

/** One exam row: its mark, whether anything is typed, and whether it is only half typed. */
function sinav(n, tur) {
  const alan = tur ? ["y", "d", "k"].map((x) => `s${n}${x}`) : [`s${n}y`];
  const p = alan.map(oku);
  const dolu = p.filter((x) => x !== null).length;
  return { puan: tur ? sinavPuani(p, tur) : p[0], yarim: dolu > 0 && dolu < alan.length };
}

function donemHesapla() {
  const tur = DIL[$("tur").value];
  const s = (kademe === "lise" ? [1, 2, 3] : [1, 2]).map((n) => sinav(n, tur));
  s.forEach((x, i) => ($(`s${i + 1}t`).textContent = tur && x.puan !== null ? `Sınav puanı ${yaz(x.puan)}` : ""));
  const sinavlar = s.map((x) => x.puan).filter((x) => x !== null);
  const diger = ["k1", "k2", "k3"].map(oku).filter((x) => x !== null);
  const proje = oku("proje");
  const bos = [0, 1].filter((i) => s[i].puan === null);
  const hatali = kutular.some((k) => k.getAttribute("aria-invalid") === "true");
  const r = hatali ? null : donem(kademe, sinavlar, diger, proje);

  $("puan").textContent = r ? yaz(r.puan) : "-";
  $("durum").textContent = hatali ? "Puan 0 ile 100 arasında olmalı" : !r ? "Puanlarını yaz" : bos.length ? "Şu ana kadarki puanın" : "Dönem puanın";
  $("islem").textContent = r && r.ham !== r.puan ? `Yuvarlanmadan önce ${goster(r.ham, 4)}` : "";
  $("serit").textContent = r ? `${yaz(r.puan)} · ${$("durum").textContent}` : $("durum").textContent;

  const notlar = [];
  if (r) {
    if (s.some((x) => x.yarim)) notlar.push("Yazılı, dinleme ve konuşmanın üçü de yazılmadan o sınav hesaba katılmaz.");
    if (!diger.length) notlar.push(kademe === "lise" ? "Performans puanı yazılmadı." : "Derse katılım puanı yazılmadı.");
    if (bos.length) {
      const hesap = (x) => donem(kademe, [...sinavlar, ...bos.map(() => x)], diger, proje);
      const ad = bos.length === 2 ? "iki sınavın her birinden" : `${bos[0] + 1}. sınavdan`;
      const hedef = oku("hedef");
      const hedefler = [...new Set([50, 70, 85, ...(hedef ? [hedef / SCALE] : [])])].sort((a, b) => a - b);
      for (const h of hedefler) {
        const g = gerekli(hesap, h);
        const hy = goster(h * SCALE, Number.isInteger(h) ? 0 : 2);
        if (g === 0) continue;
        if (g === null) {
          notlar.push(`Dönem puanının ${hy} olması için 100 almak da yetmiyor.`);
          break;
        }
        notlar.push(`Dönem puanı <b>${hy}</b> için ${ad} en az <b>${g}</b>.`);
      }
    }
  }
  liste($("notlar"), notlar);
}

function yilHesapla() {
  const [bir, iki] = [oku("d1"), oku("d2")];
  const turkce = kademe === "ortaokul" && $("tur").value === "turkce";
  const sinir = turkce ? 70 : 50;
  const el = $("yil");
  if (bir === null) return void (el.textContent = iki === null ? "Birinci dönem puanını yaz, ikinci dönem için gerekeni göstereyim." : "Birinci dönem puanını da yaz.");
  if (iki === null) {
    const g = ikinciGerekli(kademe, bir, turkce);
    el.textContent = g === null ? `Yıl sonu ${sinir} için ikinci dönem 100 almak da yetmiyor. Kararı öğretmenler kurulu verir.` : g === 0 ? "İkinci dönem puanın ne olursa olsun bu dersten geçiyorsun." : `Bu dersten geçmek için ikinci dönem puanın en az ${yaz(g)} olmalı.`;
    return;
  }
  const r = yilSonu(kademe, bir, iki, turkce);
  const son = `Yıl sonu puanın ${yaz(r.puan)}. `;
  if (r.ikinciyle) el.textContent = `${son}Ortalama 50'nin altında ama ikinci dönem 70 ve üzeri olduğu için dersten geçtin.`;
  else if (r.gecti) el.textContent = `${son}Dersten geçtin.`;
  else el.textContent = son + (kademe === "lise" ? "Bu dersten başarısız sayılırsın." : `Sınır ${sinir}. Sınıf geçme kararını öğretmenler kurulu verir.`);
}

function hesapla() {
  for (const k of kutular) k.setAttribute("aria-invalid", String(Boolean(k.value.trim()) && !k.closest("[hidden]") && puanOku(k.value) === null));
  donemHesapla();
  yilHesapla();
}

function goruntule() {
  for (const b of document.querySelectorAll("[data-sec]")) b.setAttribute("aria-pressed", String(b.dataset.sec === kademe));
  for (const el of document.querySelectorAll("[data-kademe]")) {
    el.hidden = el.dataset.kademe !== kademe;
    if (el.tagName === "OPTION") el.disabled = el.hidden;
  }
  if ($("tur").selectedOptions[0]?.disabled) $("tur").value = "ders";
  const tur = DIL[$("tur").value];
  for (const el of document.querySelectorAll(".sozlu")) el.hidden = !tur;
  $("pay").textContent = tur ? `Sınav puanının %${PAYLAR[tur][0]} kadarı yazılı, %${PAYLAR[tur][1]} kadarı dinleme, %${PAYLAR[tur][2]} kadarı konuşmadır.` : "";
  $("k-ad").textContent = kademe === "lise" ? "Performans puanları" : "Derse katılım puanları";
  hesapla();
}

function sakla() {
  try {
    localStorage.setItem(KEY, JSON.stringify({ kademe, tur: $("tur").value, puan: Object.fromEntries(kutular.map((k) => [k.id, k.value])) }));
  } catch {}
}

for (const b of document.querySelectorAll("[data-sec]"))
  b.addEventListener("click", () => {
    kademe = b.dataset.sec;
    goruntule();
    sakla();
  });
$("tur").addEventListener("change", () => {
  goruntule();
  sakla();
});
for (const k of kutular)
  k.addEventListener("input", () => {
    hesapla();
    sakla();
  });
$("temizle").addEventListener("click", () => {
  for (const k of kutular) k.value = "";
  hesapla();
  sakla();
});

try {
  const k = JSON.parse(localStorage.getItem(KEY) || "{}");
  if (k.kademe === "lise") kademe = "lise";
  if (Object.hasOwn(DIL, k.tur)) $("tur").value = k.tur;
  for (const el of kutular) if (typeof k.puan?.[el.id] === "string") el.value = k.puan[el.id];
} catch {}
if (location.hash === "#lise" || location.hash === "#ortaokul") kademe = location.hash.slice(1);
goruntule();
