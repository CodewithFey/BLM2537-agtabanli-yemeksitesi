function kayitliTarifleriGetir() {
    const kayit = localStorage.getItem("tarifler");
    if (kayit === null) {
        return [];
    }
    return JSON.parse(kayit);
}

function elemanOlustur(etiket, yazi) {
    const eleman = document.createElement(etiket);
    eleman.textContent = yazi;
    return eleman;
}

function listeOlustur(etiket, metin) {
    const liste = document.createElement(etiket);
    const satirlar = metin.split("\n");
    for (let i = 0; i < satirlar.length; i++) {
        if (satirlar[i].trim() !== "") {
            liste.appendChild(elemanOlustur("li", satirlar[i].trim()));
        }
    }
    return liste;
}

// tarif ekleme
const form = document.getElementById("tarifFormu");

if (form) {
    const mesaj = document.getElementById("mesaj");
    const duzenlenecek = localStorage.getItem("duzenlenecek");
    localStorage.removeItem("duzenlenecek");

    if (duzenlenecek !== null) {
        const tarif = kayitliTarifleriGetir()[Number(duzenlenecek)];
        const kategori = document.getElementById("kategori");

        document.getElementById("sayfaBasligi").textContent = "Tarifi Düzenle";
        document.getElementById("tarifAdi").value = tarif.ad;
        document.getElementById("sure").value = tarif.sure;
        document.getElementById("kisi").value = tarif.kisi;
        document.getElementById(tarif.zorluk.toLowerCase()).checked = true;
        document.getElementById("vejetaryen").checked = tarif.vejetaryen;
        document.getElementById("malzemeler").value = tarif.malzemeler;
        document.getElementById("hazirlanis").value = tarif.hazirlanis;
        document.getElementById("kaydetDugmesi").textContent = "Değişiklikleri Kaydet";

        for (let i = 0; i < kategori.options.length; i++) {
            if (kategori.options[i].text === tarif.kategori) {
                kategori.selectedIndex = i;
            }
        }
    }

    form.addEventListener("submit", function (olay) {
        olay.preventDefault();

        const tarifAdi = document.getElementById("tarifAdi");
        const sure = document.getElementById("sure");
        const kisi = document.getElementById("kisi");
        const malzemeler = document.getElementById("malzemeler");
        const hazirlanis = document.getElementById("hazirlanis");

        let hataVar = false;

        tarifAdi.classList.remove("hata");
        sure.classList.remove("hata");
        kisi.classList.remove("hata");
        malzemeler.classList.remove("hata");
        hazirlanis.classList.remove("hata");

        if (tarifAdi.value.trim() === "") {
            tarifAdi.classList.add("hata");
            hataVar = true;
        }

        if (sure.value === "" || Number(sure.value) <= 0) {
            sure.classList.add("hata");
            hataVar = true;
        }

        if (kisi.value === "" || Number(kisi.value) <= 0) {
            kisi.classList.add("hata");
            hataVar = true;
        }

        if (malzemeler.value.trim() === "") {
            malzemeler.classList.add("hata");
            hataVar = true;
        }

        if (hazirlanis.value.trim() === "") {
            hazirlanis.classList.add("hata");
            hataVar = true;
        }

        if (hataVar) {
            mesaj.textContent = "Kırmızı alanları kontrol et. Süre ve kişi sayısı 0'dan büyük olmalı.";
            mesaj.classList.remove("basarili");
        } else {
            const kategori = document.getElementById("kategori");
            const zorluk = document.querySelector('input[name="zorluk"]:checked');
            const vejetaryen = document.getElementById("vejetaryen");

            const tarif = {
                ad: tarifAdi.value.trim(),
                kategori: kategori.options[kategori.selectedIndex].text,
                sure: Number(sure.value),
                kisi: Number(kisi.value),
                zorluk: zorluk.value,
                vejetaryen: vejetaryen.checked,
                malzemeler: malzemeler.value.trim(),
                hazirlanis: hazirlanis.value.trim()
            };

            const tarifler = kayitliTarifleriGetir();

            if (duzenlenecek !== null) {
                tarifler[Number(duzenlenecek)] = tarif;
                localStorage.setItem("tarifler", JSON.stringify(tarifler));
                location.href = "tarifler.html";
            } else {
                tarifler.push(tarif);
                localStorage.setItem("tarifler", JSON.stringify(tarifler));

                form.reset();
                mesaj.textContent = tarif.ad + " kaydedildi. Tarifler sayfasında görebilirsin.";
                mesaj.classList.add("basarili");
            }
        }

        mesaj.classList.remove("gizli");
    });
}

// tarifleri listeleme
const tarifListesi = document.getElementById("tarifListesi");

if (tarifListesi) {
    const eklenenTarifler = document.getElementById("eklenenTarifler");
    const tarifler = kayitliTarifleriGetir();

    for (let i = 0; i < tarifler.length; i++) {
        const tarif = tarifler[i];
        const bolumId = "eklenen" + i;

        const satir = document.createElement("tr");
        const adHucresi = document.createElement("td");
        const baglanti = elemanOlustur("a", tarif.ad);
        baglanti.href = "#" + bolumId;
        adHucresi.appendChild(baglanti);
        satir.appendChild(adHucresi);
        satir.appendChild(elemanOlustur("td", tarif.kategori));
        satir.appendChild(elemanOlustur("td", tarif.sure + " dakika"));
        satir.appendChild(elemanOlustur("td", tarif.kisi));

        const islemHucresi = document.createElement("td");

        const duzenleDugmesi = elemanOlustur("button", "Düzenle");
        duzenleDugmesi.className = "duzenle";
        duzenleDugmesi.addEventListener("click", function () {
            localStorage.setItem("duzenlenecek", i);
            location.href = "tarif-ekle.html";
        });
        islemHucresi.appendChild(duzenleDugmesi);

        const silDugmesi = elemanOlustur("button", "Sil");
        silDugmesi.className = "sil";
        silDugmesi.addEventListener("click", function () {
            if (confirm(tarif.ad + " tarifini silmek istediğine emin misin?")) {
                tarifler.splice(i, 1);
                localStorage.setItem("tarifler", JSON.stringify(tarifler));
                location.reload();
            }
        });
        islemHucresi.appendChild(silDugmesi);
        satir.appendChild(islemHucresi);
        tarifListesi.appendChild(satir);

        let bilgi = "Zorluk: " + tarif.zorluk;
        if (tarif.vejetaryen) {
            bilgi = bilgi + ", vejetaryen tarif";
        }

        const bolum = document.createElement("section");
        bolum.id = bolumId;
        bolum.appendChild(elemanOlustur("h2", tarif.ad));
        bolum.appendChild(elemanOlustur("p", bilgi));
        bolum.appendChild(elemanOlustur("h3", "Malzemeler"));
        bolum.appendChild(listeOlustur("ul", tarif.malzemeler));
        bolum.appendChild(elemanOlustur("h3", "Hazırlanışı"));
        bolum.appendChild(listeOlustur("ol", tarif.hazirlanis));
        eklenenTarifler.appendChild(bolum);
    }

    const kategoriSecimi = document.getElementById("kategoriSecimi");
    const tarifArama = document.getElementById("tarifArama");
    const filtreMesaji = document.getElementById("filtreMesaji");

    function tarifleriSuz() {
        const secilen = kategoriSecimi.value;
        const aranan = tarifArama.value.trim().toLocaleLowerCase("tr");
        const satirlar = tarifListesi.querySelectorAll("tr");
        let gorunen = 0;

        for (let i = 0; i < satirlar.length; i++) {
            const ad = satirlar[i].cells[0].textContent.toLocaleLowerCase("tr");
            const kategori = satirlar[i].cells[1].textContent;

            if ((secilen === "Tümü" || kategori === secilen) && ad.includes(aranan)) {
                satirlar[i].classList.remove("gizli");
                gorunen++;
            } else {
                satirlar[i].classList.add("gizli");
            }
        }

        if (gorunen === 0) {
            filtreMesaji.classList.remove("gizli");
        } else {
            filtreMesaji.classList.add("gizli");
        }
    }

    kategoriSecimi.addEventListener("change", tarifleriSuz);
    tarifArama.addEventListener("input", tarifleriSuz);
}

// ne pişirsem
const araFormu = document.getElementById("araFormu");

if (araFormu) {
    const hazirTarifler = [
        { ad: "Menemen", sayfa: "tarifler.html#menemen", malzemeler: "yumurta, domates, yeşil biber, sıvı yağ, tuz" },
        { ad: "Krep", sayfa: "tarifler.html#krep", malzemeler: "yumurta, süt, un, sıvı yağ, tuz" },
        { ad: "Mercimek Çorbası", sayfa: "tarifler.html#mercimek", malzemeler: "kırmızı mercimek, soğan, havuç, su, tuz" },
        { ad: "Domatesli Makarna", sayfa: "tarifler.html#makarna", malzemeler: "makarna, domates, domates salçası, sıvı yağ, tuz, karabiber" },
        { ad: "Mermer Kek", sayfa: "tarifler.html#kek", malzemeler: "yumurta, şeker, süt, sıvı yağ, un, kabartma tozu, kakao" },
        { ad: "Damla Çikolatalı Kurabiye", sayfa: "tarifler.html#kurabiye", malzemeler: "tereyağı, toz şeker, yumurta, un, kabartma tozu, vanilya, damla çikolata" }
    ];

    araFormu.addEventListener("submit", function (olay) {
        olay.preventDefault();

        const elimdekiler = document.getElementById("elimdekiler");
        const sonucMesaji = document.getElementById("sonucMesaji");
        const sonuclar = document.getElementById("sonuclar");

        sonuclar.textContent = "";
        elimdekiler.classList.remove("hata");

        if (elimdekiler.value.trim() === "") {
            elimdekiler.classList.add("hata");
            sonucMesaji.textContent = "Önce elindeki malzemeleri yaz.";
        } else {
            const arananlar = elimdekiler.value.toLocaleLowerCase("tr").split(",");

            const tumTarifler = hazirTarifler.slice();
            const kayitliTarifler = kayitliTarifleriGetir();
            for (let i = 0; i < kayitliTarifler.length; i++) {
                tumTarifler.push({
                    ad: kayitliTarifler[i].ad,
                    sayfa: "tarifler.html#eklenen" + i,
                    malzemeler: kayitliTarifler[i].malzemeler
                });
            }

            let bulunan = 0;

            for (let i = 0; i < tumTarifler.length; i++) {
                const malzemeler = tumTarifler[i].malzemeler.toLocaleLowerCase("tr");
                let eslesen = 0;

                for (let j = 0; j < arananlar.length; j++) {
                    const malzeme = arananlar[j].trim();
                    if (malzeme !== "" && malzemeler.includes(malzeme)) {
                        eslesen++;
                    }
                }

                if (eslesen > 0) {
                    const madde = document.createElement("li");
                    const baglanti = elemanOlustur("a", tumTarifler[i].ad);
                    baglanti.href = tumTarifler[i].sayfa;
                    madde.appendChild(baglanti);
                    madde.appendChild(elemanOlustur("span", " - " + eslesen + " malzemen bu tarifte var"));
                    sonuclar.appendChild(madde);
                    bulunan++;
                }
            }

            if (bulunan === 0) {
                sonucMesaji.textContent = "Bu malzemelerle yapılabilecek bir tarif bulamadım.";
            } else {
                sonucMesaji.textContent = "Bu malzemelerle yapabileceğin " + bulunan + " tarif var:";
            }
        }
    });
}
