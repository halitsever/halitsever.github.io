/** Turkish calculator page: school certificates from weighted marks. Example numbers come from the page's own rules. */
import { OKULLAR, SCALE, dersListesi, goster, belge, satir } from "../../public/takdir-tesekkur-hesaplama/belge.js";

export const PATH = "/takdir-tesekkur-hesaplama/";
export const UPDATED = "2026-12-27";
const title = "Takdir Teşekkür Hesaplama 2026-2027 (5-12. Sınıf)";
const description = "Dönem puanlarını yaz, ağırlıklı ortalaman ve takdir mi teşekkür mü alacağın çıksın. Ortaokul ve lise ders saatleri hazır, takdire kaç puan kaldığını da söyler.";
const ORTAOKUL_YON = "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=19942&MevzuatTur=7&MevzuatTertip=5";
const LISE_YON = "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=18812&MevzuatTur=7&MevzuatTertip=5";
const CIZELGE = "https://ttkb.meb.gov.tr/www/haftalik-ders-cizelgeleri/kategori/7";

const ornekPuan = { Türkçe: 88, Matematik: 76, "Fen Bilimleri": 82, "Sosyal Bilgiler": 90, "Yabancı Dil": 85, "Din Kültürü ve Ahlak Bilgisi": 95, "Görsel Sanatlar": 100, Müzik: 100, "Beden Eğitimi ve Spor": 100, "Bilişim Teknolojileri ve Yazılım": 92 };
const ornek = dersListesi("ortaokul", 5).map((d) => ({ ...d, puan: ornekPuan[d.ad] * SCALE }));
const ornekSonuc = belge(ornek, "ortaokul");
const besSaat = ornek.reduce((t, d) => t + d.saat, 0);
const etki = (saat) => (saat / besSaat).toFixed(2).replace(".", ",");

function saatTablosu(okul) {
  const o = OKULLAR[okul];
  const toplam = o.siniflar.map((s) => dersListesi(okul, s).reduce((t, d) => t + d.saat, 0));
  return `<div class="tablo saatler"><table><thead><tr><th scope="col">Ders</th>${o.siniflar.map((s) => `<th scope="col">${s}. sınıf</th>`).join("")}</tr></thead>
<tbody>${o.dersler.map(([ad, ...h]) => `<tr><th scope="row">${ad}</th>${h.map((x) => `<td>${x || "-"}</td>`).join("")}</tr>`).join("")}
<tr><th scope="row">Puanlı zorunlu ders toplamı</th>${toplam.map((t) => `<td>${t}</td>`).join("")}</tr></tbody></table></div>`;
}

const faq = [
  ["80 ortalama takdir mi, teşekkür mü?", "80 ortalama teşekkür belgesi getirir. Takdir için ortalamanın en az 85,00 olması gerekir. 70,00 ile 84,99 arasındaki her ortalama teşekkürdür."],
  ["Teşekkür 70 ile mi, 75 ile mi alınır?", "70,00 ile alınır. Ortaokulda da lisede de alt sınır aynıdır."],
  ["Bir dersim 45 olursa belge alabilir miyim?", "Alamazsın. Ortalaman 90 bile olsa, dönem puanı 50'nin altında kalan tek bir ders hem ortaokulda hem lisede belgeyi engeller. Ortaokulda Türkçe için bu sınır 70'tir."],
  ["4. sınıfta takdir teşekkür belgesi var mı?", "Yok. Yönetmelik bu iki belgeyi ortaokul ve imam hatip ortaokulu sınıfları için tanımlıyor, yani 5. sınıfta başlıyor."],
  ["84,99 ortalama 85'e yuvarlanır mı?", "Yönetmelik teşekkürü 84,99'a kadar, takdiri 85,00'ten başlatıyor ve bu ortalama için bir yuvarlama yazmıyor. Yuvarlanan şey ortaokuldaki tek tek ders puanlarıdır: 84,50 olan bir ders puanı karneye 85 olarak geçer."],
  ["Seçmeli dersler ortalamaya girer mi?", "Puanla değerlendirilen her ders kendi haftalık saatiyle girer. Seçmeli dersini listeye ekleyip saatini yaz. Rehberlik saatinin puanı olmadığı için listede yok."],
  ["2026-2027 birinci dönem karneleri ne zaman?", "MEB çalışma takvimine göre birinci dönem 22 Ocak 2027 Cuma günü bitiyor. Belgeler ortaokulda karneyle birlikte veriliyor."],
  ["Yazdığım puanlar bir yere gönderiliyor mu?", "Hayır. Hesap bu sayfada yapılır, puanların yalnızca bu tarayıcıda saklanır. Sıfırla düğmesi seçili sınıfın puanlarını siler."],
];

export function takdirHtml({ head, signature, footer, origin }) {
  const url = `${origin}${PATH}`;
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "WebApplication", name: "Takdir teşekkür hesaplama", url, description, inLanguage: "tr", applicationCategory: "EducationalApplication", operatingSystem: "Any", isAccessibleForFree: true, dateModified: UPDATED, offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" }, author: { "@type": "Person", name: "Halit Sever", url: "https://www.halit.org/" } },
    { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: "tr", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  return `<!doctype html>
<html lang="tr">
<head>
${head({ title, description, path: PATH }).replace(`${origin}/og.png`, `${origin}${PATH}og.png`)}
<link rel="stylesheet" href="${PATH}page.css">
<link rel="modulepreload" href="${PATH}belge.js">
<script type="module" src="${PATH}page.js"></script>
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
</head>
<body class="arac">
<header class="bar">
<div class="bar-in">
<a class="brand" href="/" aria-label="Halit Sever projeleri">${signature}<span>Projects</span></a>
<nav aria-label="Site"><a class="wide" href="/uyap-pdf/">PDF UDF çevirme</a><a href="https://www.halit.org/tr">halit.org</a></nav>
</div>
</header>
<main>
<h1>Takdir teşekkür hesaplama</h1>
<p class="giris">Sınıfını seç, karnedeki dönem puanlarını yaz. Ağırlıklı ortalaman <strong>70,00 ile 84,99 arasındaysa teşekkür, 85,00 ve üzerindeyse takdir</strong> alırsın. Ders saatleri 2026-2027 için hazır geliyor.</p>
<div class="hesap">
<section class="kutu" aria-labelledby="dersler-baslik">
<h2 class="sr-only" id="dersler-baslik">Dersler ve puanlar</h2>
<div class="secim">
<div><label for="okul">Okul türü</label><select id="okul">${Object.entries(OKULLAR).map(([k, o]) => `<option value="${k}">${o.ad}</option>`).join("")}</select></div>
<div class="chips" id="sinif" role="group" aria-label="Sınıf">${OKULLAR.ortaokul.siniflar.map((s) => `<button type="button" class="chip" data-sinif="${s}" aria-pressed="${s === 5}">${s}. sınıf</button>`).join("")}</div>
</div>
<table class="dersler"><thead><tr><th scope="col">Ders</th><th scope="col">Saat</th><th scope="col">Puan</th><th><span class="sr-only">Çıkar</span></th></tr></thead>
<tbody id="dersler">${dersListesi("ortaokul", 5).map((d) => satir(d)).join("")}</tbody></table>
<div class="dugmeler"><button type="button" class="btn btn-outline" id="ekle">Seçmeli ders ekle</button><button type="button" class="btn btn-outline" id="temizle">Sıfırla</button></div>
<fieldset class="engeller" id="engeller"><legend class="sr-only">Belgeyi engelleyen durumlar</legend>
<label data-kademe="ortaokul"><input type="checkbox" data-not="Kınama ya da okul değiştirme yaptırımı varken o yıl belge verilmez.">Bu yıl kınama ya da okul değiştirme yaptırımı aldım</label>
<label data-kademe="ortaokul"><input type="checkbox" data-not="20 gün ve üzeri özürsüz devamsızlıkta belge verilmez.">20 gün ve üzeri özürsüz devamsızlığım var</label>
<label data-kademe="lise" hidden><input type="checkbox" data-not="Belge için davranış puanı 100 olmalı.">Davranış puanım 100'ün altında</label>
<label data-kademe="lise" hidden><input type="checkbox" data-not="Devamsızlık sınırı aşılınca belge verilmez.">Özürsüz 10 günü ya da toplam 30 günü aştım</label>
</fieldset>
<p class="serit" id="serit" aria-hidden="true">Puanlarını yaz</p>
</section>
<section class="kutu sonuc" id="sonuc" aria-labelledby="sonuc-baslik">
<h2 class="etiket" id="sonuc-baslik">Dönem ortalaması</h2>
<div role="status"><p class="buyuk" id="ortalama">-</p><p class="belge" id="belge">Puanlarını yaz</p></div>
<p class="islem" id="islem"></p>
<ul id="notlar"></ul>
</section>
</div>
<article>
<h2>Takdir ve teşekkür kaç puanla alınır?</h2>
<p>Sınırlar ortaokulda ve lisede aynı. Ayrıldıkları yer, ortalamanın yanında aranan koşullar.</p>
<div class="tablo"><table><thead><tr><th scope="col">Koşul</th><th scope="col">Ortaokul</th><th scope="col">Lise</th></tr></thead><tbody>
<tr><th scope="row">Teşekkür</th><td>70,00-84,99</td><td>70,00-84,99</td></tr>
<tr><th scope="row">Takdir</th><td>85,00 ve üzeri</td><td>85,00 ve üzeri</td></tr>
<tr><th scope="row">En düşük ders puanı</th><td>Türkçe 70, diğerleri 50</td><td>Hepsi 50</td></tr>
<tr><th scope="row">Disiplin</th><td>O yıl kınama ya da okul değiştirme olmayacak</td><td>Davranış puanı 100 olacak</td></tr>
<tr><th scope="row">Devamsızlık</th><td>Özürsüz 20 günün altında</td><td>Özürsüz en çok 10, toplam en çok 30 gün</td></tr>
</tbody></table></div>
<p>Ortaokuldaki 20 gün kuralı yeni: 28 Temmuz 2026'da yönetmeliğe eklendi ve sınıfı öğretmenler kurulu kararıyla geçen öğrencileri kapsıyor. Lisede sürekli tedavi gibi durumlarda toplam devamsızlık sınırı daha yüksek. Kaynaklar: <a href="${ORTAOKUL_YON}">Okul Öncesi Eğitim ve İlköğretim Kurumları Yönetmeliği</a> madde 53 ve 54, <a href="${LISE_YON}">Ortaöğretim Kurumları Yönetmeliği</a> madde 36 ve 160.</p>

<h2>Ağırlıklı ortalama nasıl hesaplanır?</h2>
<p>Her dersin puanını haftalık saatiyle çarp, çıkanları topla, sonucu toplam saate böl. 5. sınıftan bir örnek:</p>
<div class="tablo"><table><thead><tr><th scope="col">Ders</th><th scope="col">Saat</th><th scope="col">Puan</th><th scope="col">Çarpım</th></tr></thead><tbody>
${ornek.map((d) => `<tr><th scope="row">${d.ad}</th><td>${d.saat}</td><td>${goster(d.puan, 0)}</td><td>${goster(d.saat * d.puan, 0)}</td></tr>`).join("\n")}
<tr><th scope="row">Toplam</th><td>${ornekSonuc.saat}</td><td></td><td>${goster(ornekSonuc.toplam, 0)}</td></tr>
</tbody></table></div>
<p>${goster(ornekSonuc.toplam, 0)} ÷ ${ornekSonuc.saat} = ${goster(ornekSonuc.ortalama)}. Türkçe 70'in, diğer dersler 50'nin üstünde olduğu için bu öğrenci ${ornekSonuc.sonuc === "takdir" ? "takdir" : "teşekkür"} alır.</p>
<p>Saati çok olan ders ortalamayı daha çok oynatır. 5. sınıfta Türkçeden gelen 1 puan ortalamayı ${etki(6)}, müzikten gelen 1 puan ${etki(1)} yükseltir. Takdire az kaldıysa önce Türkçe ve matematiğe bakmak daha hızlı sonuç verir.</p>

<h2 id="donem-puani">Dönem puanı hesaplama</h2>
<p data-kademe="ortaokul">Ortaokulda iki yazılı puanı ile katılım ve proje ortalaması toplanıp üçe bölünür. Yarım ve üstü yukarı yuvarlanır, yani 69,50 karneye 70 olarak geçer. O dönem proje yoksa kutuyu boş bırak.</p>
<p data-kademe="lise" hidden>Lisede dersin sınav, performans ve varsa proje puanlarının hepsi toplanıp sayısına bölünür. Meslek liselerindeki uygulamalı derslerin hesabı farklıdır.</p>
<p>Sınavından kaç alman gerektiğini görmek için <a href="/ders-notu-hesaplama/">ders notu hesaplama</a> sayfasını aç.</p>
<div class="donem kutu">
<div class="d-alanlar" data-kademe="ortaokul">
<div><label for="d-sinav">İki yazılı puanı</label><input id="d-sinav" type="text" autocomplete="off" placeholder="70 85"></div>
<div><label for="d-katilim">Ders etkinliklerine katılım puanları</label><input id="d-katilim" type="text" autocomplete="off" placeholder="90 95"></div>
<div><label for="d-proje">Proje puanı</label><input id="d-proje" type="text" autocomplete="off"></div>
</div>
<div class="d-alanlar" data-kademe="lise" hidden>
<div><label for="d-hepsi">Bu dersten aldığın bütün puanlar</label><input id="d-hepsi" type="text" autocomplete="off" placeholder="70 80 90 95"></div>
</div>
<output id="d-sonuc" for="d-sinav d-katilim d-proje d-hepsi"></output>
</div>

<h2>Ortaokul haftalık ders saatleri</h2>
<p>5, 6, 7 ve 8. sınıfın 2026-2027 saatleri. MEB bu çizelgeyi Eylül 2026'da yeniledi.</p>
${saatTablosu("ortaokul")}
<p>İmam hatip ortaokulunun saatleri farklı. Yukarıdan okul türünü seçince liste ona göre değişir.</p>

<h2>Anadolu lisesi haftalık ders saatleri</h2>
<p>9 ve 10. sınıfta derslerin çoğu ortak. 11 ve 12. sınıfta matematik, fizik gibi dersler seçmeli olduğu için onları kendi saatleriyle eklemen gerekir.</p>
${saatTablosu("anadolu")}
<p>Çizelgelerin tamamı <a href="${CIZELGE}">Talim ve Terbiye Kurulunun sayfasında</a>. Fen lisesi ya da meslek lisesindeysen Anadolu lisesini seç, saatleri düzelt, eksik dersleri ekle. Hesap kuralı aynı.</p>

<h2>Onur ve üstün başarı belgesi</h2>
<p>Onur belgesi lisede verilir ve puana bağlı değildir. Örnek davranış, sosyal çalışma ya da okula düzenli devam gibi nedenlerle okulun ödül kurulu karar verir. Üstün başarı belgesi ise lise boyunca en az üç öğretim yılının her iki döneminde takdir alanlara verilir.</p>

<h2>Sık sorulan sorular</h2>
${faq.map(([q, a]) => `<h3>${q}</h3>\n<p>${a}</p>`).join("\n")}
</article>
</main>
${footer}
</body>
</html>
`;
}
