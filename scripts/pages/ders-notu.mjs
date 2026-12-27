/** Turkish calculator page: the term and year mark of one lesson. Example numbers come from the page's own rules. */
import { SCALE, goster } from "../../public/takdir-tesekkur-hesaplama/belge.js";
import { yaz, sinavPuani, donem, gerekli } from "../../public/ders-notu-hesaplama/not.js";
import { PATH as TAKDIR_PATH } from "./takdir.mjs";

export const PATH = "/ders-notu-hesaplama/";
export const UPDATED = "2026-12-27";
const title = "Ders Notu Hesaplama 2026-2027: Ortaokul ve Lise";
const description = "Yazılı, performans, katılım ve proje puanlarını yaz, dönem puanın çıksın. İkinci yazılıdan ve ikinci dönemden kaç alman gerektiğini de gösterir.";
const ORTAOKUL_YON = "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=19942&MevzuatTur=7&MevzuatTertip=5";
const LISE_YON = "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=18812&MevzuatTur=7&MevzuatTertip=5";
const YONERGE = "https://www.meb.gov.tr/yazili-ve-uygulamali-sinavlar-yonergesi-yayimlandi/haber/31189/tr";

const p = (...x) => x.map((v) => v * SCALE);
const orta = donem("ortaokul", p(70, 80), p(90, 100), 85 * SCALE);
const ortaProjesiz = donem("ortaokul", p(70, 80), p(90, 100), null);
const lise = donem("lise", p(70, 80), p(90, 95), null);
const dil = sinavPuani(p(60, 80, 100), "dil");
const edebiyat = sinavPuani(p(60, 80, 100), "edebiyat");

/** What the second exam has to be when both other marks are known, straight from the rules. */
const ILK = [40, 50, 60, 70, 80];
const ikinci = (kademe, ilk, hedef) => gerekli((x) => donem(kademe, [ilk * SCALE, x], p(85, 85), null), hedef);
const ikinciTablo = (kademe) =>
  `<div class="tablo saatler"><table><thead><tr><th scope="col">1. sınav</th>${[50, 70, 85].map((h) => `<th scope="col">${h} için</th>`).join("")}</tr></thead><tbody>${ILK.map((i) => `<tr><th scope="row">${i}</th>${[50, 70, 85].map((h) => `<td>${ikinci(kademe, i, h) ?? "Olmuyor"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

const faq = [
  ["Ders notu 49,50 olursa 50'ye yuvarlanır mı?", "Ortaokulda evet, yarım ve üstü bir üst tam puana çıkar. Lisede dönem puanı virgülden sonra dört basamakla bırakılır, yuvarlama yazmaz."],
  ["Proje almadığım derste puanım düşer mi?", "Hayır. Proje her dersten değil, yılda en az bir dersten hazırlanır. Projen yoksa kutuyu boş bırak, hesap diğer puanlarla yapılır. Ortaokulda aldığın projeyi teslim etmezsen puanı sıfır olur, o zaman kutuya 0 yaz."],
  ["Sınava girmezsem ne olur?", "Geçerli özrün yoksa ortaokulda e-Okul'a G işlenir ama sınav yine sayıya katılır, yani ortalamayı 0 almış gibi düşürür. Özrün varsa velinin beş iş günü içinde okula yazılı bildirmesi gerekir."],
  ["Lisede ikinci dönem 70 alınca ders geçilir mi?", "Evet. İkinci dönem puanın en az 70 ise birinci dönem puanına bakılmaz. Ortaokulda böyle bir kural yok, iki dönemin ortalaması alınır."],
  ["Ders notu hesabında haftalık ders saati önemli mi?", "Tek dersin puanında önemli değil. Ders saati, bütün derslerin ağırlıklı ortalaması alınırken devreye girer."],
  ["Dinleme ve konuşma sınavı ayrı bir sınav mı sayılır?", "Hayır. Yazılı, dinleme ve konuşma puanları birleşip tek bir sınav puanı olur. Dönemde iki sınav varsa bu hesap iki kez yapılır."],
  ["Bu hesap üniversite için geçerli mi?", "Hayır. Üniversitede vize ve final yüzdelerini dersin kendisi belirler. Bu sayfa ortaokul ve lise yönetmeliklerine göre hesaplar."],
];

const sinavSatiri = (n) => `<fieldset${n === 3 ? ' data-kademe="lise" hidden' : ""}><legend>${n}. sınav${n === 3 ? " (yapıldıysa)" : ""}</legend>
<div class="uclu"><div><input id="s${n}y" type="text" inputmode="decimal" autocomplete="off" aria-label="${n}. sınav yazılı puanı"><small class="sozlu" hidden>Yazılı</small></div><div class="sozlu" hidden><input id="s${n}d" type="text" inputmode="decimal" autocomplete="off" aria-label="${n}. sınav dinleme puanı"><small>Dinleme</small></div><div class="sozlu" hidden><input id="s${n}k" type="text" inputmode="decimal" autocomplete="off" aria-label="${n}. sınav konuşma puanı"><small>Konuşma</small></div></div>
<p class="ara" id="s${n}t"></p></fieldset>`;

export function dersNotuHtml({ head, signature, footer, origin }) {
  const url = `${origin}${PATH}`;
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "WebApplication", name: "Ders notu hesaplama", url, description, inLanguage: "tr", applicationCategory: "EducationalApplication", operatingSystem: "Any", isAccessibleForFree: true, dateModified: UPDATED, offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" }, author: { "@type": "Person", name: "Halit Sever", url: "https://www.halit.org/" } },
    { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: "tr", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  return `<!doctype html>
<html lang="tr">
<head>
${head({ title, description, path: PATH }).replace(`${origin}/og.png`, `${origin}${PATH}og.png`)}
<link rel="stylesheet" href="${TAKDIR_PATH}page.css">
<link rel="stylesheet" href="${PATH}page.css">
<link rel="modulepreload" href="${TAKDIR_PATH}belge.js">
<link rel="modulepreload" href="${PATH}not.js">
<script type="module" src="${PATH}page.js"></script>
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
</head>
<body class="arac">
<header class="bar">
<div class="bar-in">
<a class="brand" href="/" aria-label="Halit Sever projeleri">${signature}<span>Projects</span></a>
<nav aria-label="Site"><a class="wide" href="${TAKDIR_PATH}">Takdir teşekkür</a><a href="https://www.halit.org/tr">halit.org</a></nav>
</div>
</header>
<main>
<h1>Ders notu hesaplama</h1>
<p class="giris">Bir dersin puanlarını yaz, karneye geçecek <strong>dönem puanın</strong> çıksın. Girmediğin sınavı boş bırakırsan ondan kaç alman gerektiğini görürsün.</p>
<div class="hesap">
<section class="kutu" aria-labelledby="puan-baslik">
<h2 class="sr-only" id="puan-baslik">Bu dönemin puanları</h2>
<div class="secim">
<div class="chips" role="group" aria-label="Okul"><button type="button" class="chip" data-sec="ortaokul" aria-pressed="true">Ortaokul</button><button type="button" class="chip" data-sec="lise" aria-pressed="false">Lise</button></div>
<div><label for="tur">Ders</label><select id="tur"><option value="ders">Matematik, fen, tarih ve diğerleri</option><option value="turkce" data-kademe="ortaokul">Türkçe</option><option value="edebiyat" data-kademe="lise" hidden disabled>Türk dili ve edebiyatı</option><option value="dil">İngilizce ve diğer yabancı diller</option></select><p class="ara" id="pay"></p></div>
</div>
<div class="alanlar">
${[1, 2, 3].map(sinavSatiri).join("\n")}
<fieldset><legend id="k-ad">Derse katılım puanları</legend><div class="uclu">${[1, 2, 3].map((n) => `<input id="k${n}" type="text" inputmode="decimal" autocomplete="off" aria-label="${n}. puan" aria-describedby="k-ad">`).join("")}</div></fieldset>
<div class="uclu"><div><label for="proje">Proje (varsa)</label><input id="proje" type="text" inputmode="decimal" autocomplete="off"></div><div><label for="hedef">Hedefin</label><input id="hedef" type="text" inputmode="decimal" autocomplete="off" placeholder="90"></div></div>
</div>
<div class="dugmeler"><button type="button" class="btn btn-outline" id="temizle">Sıfırla</button></div>
<p class="serit" id="serit" aria-hidden="true">Puanlarını yaz</p>
</section>
<section class="kutu sonuc" aria-labelledby="sonuc-baslik">
<h2 class="etiket" id="sonuc-baslik">Dönem puanı</h2>
<div role="status"><p class="buyuk" id="puan">-</p><p class="belge" id="durum">Puanlarını yaz</p></div>
<p class="islem" id="islem"></p>
<ul id="notlar"></ul>
</section>
<section class="kutu yil" aria-labelledby="yil-baslik">
<h2 id="yil-baslik">Yıl sonu puanı</h2>
<div class="cift secim"><div><label for="d1">1. dönem puanı</label><input id="d1" type="text" inputmode="decimal" autocomplete="off"></div><div><label for="d2">2. dönem puanı</label><input id="d2" type="text" inputmode="decimal" autocomplete="off"></div></div>
<output id="yil" for="d1 d2">Birinci dönem puanını yaz, ikinci dönem için gerekeni göstereyim.</output>
</section>
</div>
<article>
<h2>Ortaokulda ders notu nasıl hesaplanır?</h2>
<p>Katılım puanlarının ortalamasını al. Projen varsa onunla toplayıp ikiye böl. Çıkan sayıyı iki sınav puanıyla topla ve üçe böl.</p>
<div class="tablo"><table><thead><tr><th scope="col">Ne</th><th scope="col">Puan</th></tr></thead><tbody>
<tr><th scope="row">1. ve 2. sınav</th><td>70 ve 80</td></tr>
<tr><th scope="row">Katılım</th><td>90 ve 100, ortalaması 95</td></tr>
<tr><th scope="row">Proje</th><td>85</td></tr>
<tr><th scope="row">Katılım ve proje birlikte</th><td>(95 + 85) ÷ 2 = 90</td></tr>
<tr><th scope="row">Dönem puanı</th><td>(70 + 80 + 90) ÷ 3 = ${yaz(orta.puan)}</td></tr>
</tbody></table></div>
<p>Aynı öğrencinin projesi olmasaydı (70 + 80 + 95) ÷ 3 = ${goster(ortaProjesiz.ham, 4)} çıkardı, karneye ${yaz(ortaProjesiz.puan)} geçerdi. Bütün puanları toplayıp sayısına bölmek burada yanlış sonuç verir, çünkü katılım ve proje birlikte tek bir sınav kadar sayılır.</p>

<h2>Lisede ders notu nasıl hesaplanır?</h2>
<p>Lisede sınav, performans ve proje puanlarının her biri eşit sayılır. Hepsini topla, kaç puan varsa ona böl. İki sınavı 70 ve 80, iki performansı 90 ve 95 olan öğrencinin puanı (70 + 80 + 90 + 95) ÷ 4 = ${yaz(lise.puan)} olur.</p>
<p>Her dönem iki yazılı yapılır ve iki performans puanı verilir. Zümre kararıyla üçüncü performans puanı, haftada altı saat ve üzeri derslerde üçüncü sınav da olabilir. Meslek lisesindeki uygulamalı derslerde temrin ve hizmet puanları da hesaba girer, bu sayfa onları hesaplamaz.</p>

<h2>İngilizce, Türkçe ve edebiyatın sınav puanı</h2>
<p>Bu derslerin sınavı yazılı, dinleme ve konuşma olarak yapılır. Üçü yüzdelerle birleşip tek sınav puanı olur.</p>
<div class="tablo"><table><thead><tr><th scope="col">Ders</th><th scope="col">Yazılı</th><th scope="col">Dinleme</th><th scope="col">Konuşma</th></tr></thead><tbody>
<tr><th scope="row">Türkçe ve yabancı dil</th><td>%50</td><td>%25</td><td>%25</td></tr>
<tr><th scope="row">Türk dili ve edebiyatı</th><td>%70</td><td>%15</td><td>%15</td></tr>
</tbody></table></div>
<p>Yazılıdan 60, dinlemeden 80, konuşmadan 100 alan öğrencinin sınav puanı İngilizcede ${yaz(dil)}, edebiyatta ${yaz(edebiyat)} olur. Yüzdeler <a href="${YONERGE}">MEB'in Yazılı ve Uygulamalı Sınavlar Yönergesi duyurusunda</a> yazıyor.</p>

<h2>İkinci sınavdan kaç almam lazım?</h2>
<p>Tabloda katılım ya da performans puanlarının ikisi de 85, proje yok. Kendi puanların için yukarıda ikinci sınavı boş bırak.</p>
<h3>Ortaokul</h3>
${ikinciTablo("ortaokul")}
<h3>Lise</h3>
${ikinciTablo("lise")}

<h2>Dersten geçmek için yıl sonu puanı kaç olmalı?</h2>
<p>Yıl sonu puanı iki dönem puanının ortalamasıdır. Ortaokulda Türkçe için 70, diğer dersler için 50 gerekir. Altında kalırsan sınıfta kalman kesinleşmez, kararı ikinci dönemin son haftasında öğretmenler kurulu verir.</p>
<p>Lisede sınır 50. İkinci dönem puanın 70 ve üzeriyse birinci dönem ne olursa olsun dersten geçersin. Yıl sonu başarı puanın en az 50 ise tek dersten kalmak çoğu derste sınıf geçmene engel olmaz. İki ya da üç dersten kalırsan sorumlu geçersin, alt sınıflardan kalanlarla birlikte altı dersi aşmamak şartıyla.</p>
<p>Bütün derslerinin ortalamasını ve alacağın belgeyi görmek için <a href="${TAKDIR_PATH}">takdir teşekkür hesaplama</a> sayfasına dönem puanlarını yaz.</p>
<p>Kaynaklar: <a href="${ORTAOKUL_YON}">Okul Öncesi Eğitim ve İlköğretim Kurumları Yönetmeliği</a> madde 22, 23, 27 ve 31, <a href="${LISE_YON}">Ortaöğretim Kurumları Yönetmeliği</a> madde 45, 50, 51, 53 ve 56-58.</p>

<h2>Sık sorulan sorular</h2>
${faq.map(([q, a]) => `<h3>${q}</h3>\n<p>${a}</p>`).join("\n")}
</article>
</main>
${footer}
</body>
</html>
`;
}
