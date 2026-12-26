/** Wires the takdir teşekkür page. Marks are kept only in this browser. */
import { OKULLAR, SCALE, baraj, dersListesi, puanOku, goster, belge, gereken, donemOrtaokul, donemLise, satir } from "./belge.js";

const $ = (id) => document.getElementById(id);
const KEY = "projects.takdir-tesekkur";
const govde = $("dersler");
let okul = "ortaokul";
let sinif = 5;
/** Lessons typed for each school and grade, so changing the grade and coming back loses nothing. */
let kayit = {};

const kademe = () => OKULLAR[okul].kademe;
const anahtar = () => `${okul}-${sinif}`;
const yazPuan = (v) => (kademe() === "ortaokul" || v % SCALE === 0 ? goster(v, 0) : goster(v));
const ADLAR = { takdir: "Takdir belgesi", tesekkur: "Teşekkür belgesi", yok: "Belge yok" };

function oku() {
  return [...govde.rows].map((tr) => {
    const saat = Number(tr.querySelector(".saat").value);
    const yazi = tr.querySelector(".puan").value.trim();
    return {
      ad: tr.querySelector(".ad")?.value.trim() || tr.dataset.ad,
      saat: Number.isInteger(saat) && saat >= 1 && saat <= 24 ? saat : 0,
      yazi,
      puan: yazi ? puanOku(yazi) : null,
      hatali: Boolean(yazi) && puanOku(yazi) === null,
      secmeli: tr.classList.contains("secmeli"),
    };
  });
}

function ciz(dersler) {
  govde.innerHTML = dersler.map((d) => satir(d, d.secmeli)).join("");
}

function sakla() {
  kayit[anahtar()] = oku().map(({ ad, saat, yazi, secmeli }) => ({ ad, saat: saat || 1, yazi, secmeli }));
  try {
    localStorage.setItem(KEY, JSON.stringify({ okul, sinif, kayit }));
  } catch {}
}

const li = (t) => `<li>${t.replace(/[&<>]/g, (c) => `&#${c.charCodeAt(0)};`)}</li>`;

function hedefSatiri(dersler, hedef, ad) {
  const g = gereken(dersler, hedef);
  if (g.tamam) return "";
  // Rounded up to what is shown, so the suggested mark always reaches the limit.
  const basamak = kademe() === "ortaokul" ? SCALE : SCALE / 100;
  const yuvarla = (v) => Math.ceil(v / basamak) * basamak;
  if (g.imkansiz) return `${ad} için boş derslerin hepsinden 100 almak da yetmiyor.`;
  // Any passing mark is enough here, so there is nothing worth saying.
  if (g.bosOrtalama <= 50 * SCALE) return "";
  if (g.bosOrtalama) return `${ad} için boş kalan derslerin ortalaması en az ${goster(Math.ceil(g.bosOrtalama / 100) * 100)} olmalı.`;
  const tek = g.tek.map((d) => ({ ...d, yeni: yuvarla(d.yeni) })).filter((d) => d.yeni <= 100 * SCALE);
  if (!tek.length) return `${ad} için tek dersi yükseltmek yetmiyor, birkaç dersin birden artması gerekir.`;
  return `${ad} için şunlardan biri yeter: ${tek.slice(0, 3).map((d) => `${d.ad} ${yazPuan(d.yeni)}`).join(", ")}.`;
}

function hesapla() {
  const dersler = oku();
  [...govde.rows].forEach((tr, i) => {
    tr.querySelector(".puan").setAttribute("aria-invalid", String(dersler[i].hatali));
    tr.querySelector(".saat").setAttribute("aria-invalid", String(!dersler[i].saat));
  });
  const hatali = dersler.find((d) => d.hatali || !d.saat);
  const gecerli = dersler.filter((d) => d.saat);
  const engeller = [...document.querySelectorAll(`#engeller [data-kademe="${kademe()}"] input:checked`)];
  const r = hatali ? null : belge(gecerli, kademe(), engeller.length > 0);
  const kart = $("sonuc");
  kart.dataset.sonuc = r ? r.sonuc : "";
  const baslik = !r ? "Puanlarını yaz" : r.bos && r.sonuc !== "yok" ? `Şu an: ${ADLAR[r.sonuc]}` : ADLAR[r.sonuc];
  $("belge").textContent = baslik;
  $("ortalama").textContent = r ? goster(r.ortalama) : "-";
  $("serit").textContent = r ? `${goster(r.ortalama)} · ${baslik}` : baslik;
  $("islem").textContent = r ? `${goster(r.toplam)} ÷ ${r.saat} saat = ${goster(r.ortalama, 4)}` : "";
  const notlar = [];
  if (hatali) notlar.push(hatali.saat ? `${hatali.ad} puanı okunamadı. 0 ile 100 arasında bir sayı yaz.` : `${hatali.ad} için haftalık saat 1 ile 24 arasında olmalı.`);
  if (r) {
    if (r.bos) notlar.push(`${r.bos} dersin puanı boş, hesaba katılmadı.`);
    for (const d of r.kalan)
      notlar.push(/^türkçe$/i.test(d.ad) && kademe() === "ortaokul" ? `Türkçe ${yazPuan(d.puan)}, belge için en az 70 olmalı.` : `${d.ad} ${yazPuan(d.puan)}, belge için en az 50 olmalı.`);
    for (const e of engeller) notlar.push(e.dataset.not);
    if (!engeller.length) {
      // A failed lesson has to reach its own floor first, so the advice starts from there.
      const duzelmis = gecerli.map((d) => (r.kalan.includes(d) ? { ...d, puan: baraj(kademe(), d.ad) } : d));
      const on = r.kalan.length ? "Bu düzelince " : "";
      for (const [hedef, ad] of [[70, "teşekkür"], [85, "takdir"]]) {
        const satiri = hedefSatiri(duzelmis, hedef, ad);
        if (satiri) notlar.push(on ? on + satiri : satiri[0].toLocaleUpperCase("tr") + satiri.slice(1));
      }
    }
  }
  $("notlar").innerHTML = notlar.filter(Boolean).map(li).join("");
}

function siniflariCiz() {
  $("sinif").innerHTML = OKULLAR[okul].siniflar.map((s) => `<button type="button" class="chip" data-sinif="${s}" aria-pressed="${s === sinif}">${s}. sınıf</button>`).join("");
  for (const el of document.querySelectorAll("[data-kademe]")) el.hidden = el.dataset.kademe !== kademe();
}

function sec(yeniOkul, yeniSinif) {
  okul = yeniOkul;
  sinif = OKULLAR[okul].siniflar.includes(yeniSinif) ? yeniSinif : OKULLAR[okul].siniflar[0];
  $("okul").value = okul;
  siniflariCiz();
  ciz(kayit[anahtar()] ?? dersListesi(okul, sinif));
  hesapla();
  donem();
}

function donem() {
  const liste = (id) => $(id).value.trim().split(/\s+/).filter(Boolean).map(puanOku);
  const lise = kademe() === "lise";
  const alanlar = lise ? [liste("d-hepsi")] : [liste("d-sinav"), liste("d-katilim"), liste("d-proje")];
  if (alanlar.flat().includes(null)) return void ($("d-sonuc").textContent = "Puanları 0 ile 100 arasında, aralarında boşlukla yaz.");
  const r = lise ? donemLise(alanlar[0]) : donemOrtaokul(...alanlar);
  if (!r) return void ($("d-sonuc").textContent = lise ? "Bu dersten aldığın bütün puanları yaz." : "İki yazılı puanı ve en az bir katılım puanı gerekiyor.");
  $("d-sonuc").textContent = lise ? `Dönem puanı ${goster(r.puan, 4)}` : `Dönem puanı ${goster(r.puan, 0)} (yuvarlamadan önce ${goster(r.ham, 4)})`;
}

$("okul").addEventListener("change", (e) => {
  sec(e.target.value, sinif);
  sakla();
});
$("sinif").addEventListener("click", (e) => {
  const b = e.target.closest("[data-sinif]");
  if (!b) return;
  const s = Number(b.dataset.sinif);
  sec(okul, s);
  sakla();
  $("sinif").querySelector(`[data-sinif="${s}"]`).focus();
});
govde.addEventListener("input", () => {
  hesapla();
  sakla();
});
govde.addEventListener("click", (e) => {
  const b = e.target.closest(".sil");
  if (!b) return;
  const tr = b.closest("tr");
  const komsu = tr.nextElementSibling ?? tr.previousElementSibling;
  tr.remove();
  (komsu?.querySelector(".sil") ?? $("ekle")).focus();
  hesapla();
  sakla();
});
$("ekle").addEventListener("click", () => {
  const n = govde.querySelectorAll(".secmeli").length + 1;
  govde.insertAdjacentHTML("beforeend", satir({ ad: `Seçmeli ders ${n}`, saat: 2 }, true));
  govde.lastElementChild.querySelector(".puan").focus();
  hesapla();
  sakla();
});
$("temizle").addEventListener("click", () => {
  delete kayit[anahtar()];
  for (const el of document.querySelectorAll("#engeller input")) el.checked = false;
  ciz(dersListesi(okul, sinif));
  hesapla();
  sakla();
});
$("engeller").addEventListener("change", hesapla);
for (const id of ["d-sinav", "d-katilim", "d-proje", "d-hepsi"]) $(id).addEventListener("input", donem);

try {
  const k = JSON.parse(localStorage.getItem(KEY) || "{}");
  if (OKULLAR[k.okul]) [okul, sinif] = [k.okul, k.sinif];
  if (k.kayit && typeof k.kayit === "object") kayit = Object.fromEntries(Object.entries(k.kayit).filter(([, v]) => Array.isArray(v)));
} catch {}
/** A link such as #9-anadolu opens that grade. */
const m = /^#(\d{1,2})-(\w+)$/.exec(location.hash);
if (m && OKULLAR[m[2]]) [okul, sinif] = [m[2], Number(m[1])];
sec(okul, sinif);
