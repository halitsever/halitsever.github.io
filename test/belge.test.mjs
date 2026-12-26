import test from "node:test";
import assert from "node:assert/strict";
import { OKULLAR, dersListesi, puanOku, goster, belge, gereken, donemOrtaokul, donemLise } from "../public/takdir-tesekkur-hesaplama/belge.js";

const p = puanOku;
const hep = (okul, sinif, puan) => dersListesi(okul, sinif).map((d) => ({ ...d, puan: p(puan) }));

/** Totals printed on the MEB schedules, without the guidance hour. */
test("hours add up to the official totals", () => {
  const want = { ortaokul: [29, 29, 29, 28], iho: [34, 34, 34, 33], anadolu: [32, 33, 19, 15], aihl: [39, 40, 24, 19] };
  for (const [k, totals] of Object.entries(want))
    OKULLAR[k].siniflar.forEach((s, i) => assert.equal(dersListesi(k, s).reduce((t, d) => t + d.saat, 0), totals[i], `${k} ${s}`));
});

test("limits are 70 and 85", () => {
  assert.equal(belge(hep("ortaokul", 5, "85"), "ortaokul").sonuc, "takdir");
  assert.equal(belge(hep("ortaokul", 5, "84,99"), "ortaokul").sonuc, "tesekkur");
  assert.equal(belge(hep("anadolu", 9, "70"), "lise").sonuc, "tesekkur");
  assert.equal(belge(hep("anadolu", 9, "69,9999"), "lise").sonuc, "yok");
});

test("one lesson under its floor stops the certificate", () => {
  const d = hep("ortaokul", 7, "95");
  d[0].puan = p("69");
  let r = belge(d, "ortaokul");
  assert.equal(r.puanla, "takdir");
  assert.equal(r.sonuc, "yok");
  assert.equal(r.kalan[0].ad, "Türkçe");
  d[0].puan = p("70");
  assert.equal(belge(d, "ortaokul").sonuc, "takdir");
  const l = hep("anadolu", 9, "95");
  l[0].puan = p("55");
  assert.equal(belge(l, "lise").sonuc, "takdir");
  l[0].puan = p("49");
  assert.equal(belge(l, "lise").sonuc, "yok");
});

test("discipline and attendance stop it too", () => assert.equal(belge(hep("anadolu", 10, "100"), "lise", true).sonuc, "yok"));

test("what is still needed", () => {
  const d = [{ ad: "A", saat: 5, puan: p("80") }, { ad: "B", saat: 5, puan: null }];
  assert.equal(goster(gereken(d, 85).bosOrtalama), "90,00");
  d[1].puan = p("80");
  assert.equal(goster(gereken(d, 85).tek[0].yeni), "90,00");
  assert.equal(gereken(d, 70).tamam, true);
  assert.equal(gereken([{ ad: "A", saat: 5, puan: p("40") }, { ad: "B", saat: 5, puan: null }], 85).imkansiz, true);
  // Reaching the shown mark must really give the certificate.
  const x = hep("ortaokul", 6, "83");
  const t = gereken(x, 85).tek[0];
  x.find((y) => y.ad === t.ad).puan = t.yeni;
  assert.equal(belge(x, "ortaokul").sonuc, "takdir");
});

test("reads and shows marks", () => {
  assert.equal(p("84,5"), 845000);
  assert.equal(p("84.5"), 845000);
  for (const bad of ["101", "100,01", "-5", "abc", ""]) assert.equal(p(bad), null, bad);
  assert.equal(goster(849960), "84,99");
});

test("term marks", () => {
  const o = donemOrtaokul([p("70"), p("68")], [p("70")], []);
  assert.equal(goster(o.ham, 4), "69,3333");
  assert.equal(goster(o.puan, 0), "69");
  assert.equal(goster(donemOrtaokul([p("70"), p("68")], [p("71")], [p("70")]).puan, 0), "70");
  assert.equal(goster(donemLise([p("70"), p("80"), p("90"), p("95")]).puan, 4), "83,7500");
});
