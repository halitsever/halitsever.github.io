import test from "node:test";
import assert from "node:assert/strict";
import { puanOku as p, goster } from "../public/takdir-tesekkur-hesaplama/belge.js";
import { yaz, sinavPuani, donem, gerekli, yilSonu, ikinciGerekli } from "../public/ders-notu-hesaplama/not.js";

const l = (...x) => x.map((v) => p(String(v)));

test("middle school gives project and participation one shared part", () => {
  assert.equal(goster(donem("ortaokul", l(70, 80), l(90, 100), p("85")).ham, 4), "80,0000");
  // A plain mean of the same five marks would be 85.
  assert.equal(goster(donem("ortaokul", l(70, 80), l(90, 100), null).ham, 4), "81,6666");
  assert.equal(donem("ortaokul", l(70, 80), l(90, 100), null).puan, p("82"));
});

test("middle school rounds halves up, high school does not round", () => {
  assert.equal(donem("ortaokul", l(70, 68), l(71), p("70")).puan, p("70"));
  assert.equal(goster(donem("lise", l(70, 80), l(90, 95), null).puan, 4), "83,7500");
  assert.equal(goster(donem("lise", l(50, 50), l(49), null).puan, 4), "49,6666");
});

test("language exams are weighted", () => {
  assert.equal(sinavPuani(l(80, 60, 100), "dil"), p("80"));
  assert.equal(sinavPuani(l(60, 80, 100), "edebiyat"), p("69"));
  assert.equal(sinavPuani([p("60"), null, p("80")], "dil"), null);
});

test("what the missing mark has to be", () => {
  const h = (x) => donem("ortaokul", [p("60"), x], l(80, 80), null);
  const n = gerekli(h, 70);
  assert.equal(n, 69);
  assert.equal(h(p("69")).puan, p("70"));
  assert.ok(h(p("68")).puan < p("70"));
  assert.equal(gerekli((x) => donem("lise", [p("10"), x], l(20, 20), null), 85), null);
});

test("year mark and passing", () => {
  assert.equal(yilSonu("lise", p("40"), p("60")).gecti, true);
  assert.equal(yilSonu("lise", p("40"), p("59")).gecti, false);
  assert.deepEqual([yilSonu("lise", p("10"), p("70")).gecti, yilSonu("lise", p("10"), p("70")).ikinciyle], [true, true]);
  assert.equal(yilSonu("ortaokul", p("10"), p("70")).gecti, false);
  assert.equal(yilSonu("ortaokul", p("65"), p("70"), true).gecti, false);
  assert.equal(yilSonu("ortaokul", p("70"), p("70"), true).gecti, true);
  assert.equal(ikinciGerekli("lise", p("20")), p("70"));
  assert.equal(ikinciGerekli("lise", p("45")), p("55"));
  assert.equal(ikinciGerekli("ortaokul", p("35"), true), null);
  assert.equal(ikinciGerekli("ortaokul", p("60"), true), p("79"));
  // 60 and 79 average 69,5, which the report card shows as 70.
  assert.equal(yilSonu("ortaokul", p("60"), p("79"), true).puan, p("70"));
});

test("marks lose only the zeros after the comma", () => {
  assert.deepEqual(["100", "80", "0", "83,75", "70,5", "49,6666", "10,01"].map((x) => yaz(p(x))), ["100", "80", "0", "83,75", "70,5", "49,6666", "10,01"]);
});
