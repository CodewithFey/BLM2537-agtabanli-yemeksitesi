# Tarif Defterim

Evde kolayca yapılabilecek yemek tariflerini bir araya getiren bir web sitesi.

**Haftalık videolar:** [Google Drive](https://drive.google.com/drive/folders/1Tlg0Vsl7HEF_vy76u4YKUF9wCRtr4_ei)

![Tarifler sayfası](img/ekran-tarifler.png)

## Sayfalar

- **Ana Sayfa:** sitenin tanıtımı
- **Tarifler:** tarif tablosu, kategori filtresi, arama ve tariflerin ayrıntıları
- **Tarif Ekle:** yeni tarif eklemek için form
- **Ne Pişirsem?:** elindeki malzemelere göre tarif önerisi
- **Hakkında:** sitenin amacı ve neler yapılabildiği

## Tarif ekleme formu

![Tarif Ekle sayfası](img/ekran-tarif-ekle.png)

## Kullanılanlar

HTML, CSS ve JavaScript. Eklenen tarifler tarayıcıda localStorage ile saklanıyor.

## Nasıl açılır?

Klasörü VS Code ile açıp `index.html` dosyasını Live Server ile çalıştırmak yeterli.

## Haftalık ilerleme

### Hafta 1

İlk sayfa hazırlandı. Menemen ve mercimek çorbası tariflerini fotoğraflarıyla ekledim, renkleri ayrı bir CSS dosyasında verdim.

### Hafta 2

Site 4 sayfa oldu: ana sayfa, tarifler, tarif ekle ve hakkında. Her sayfada aynı menü var. Tarifler sayfasına tarif tablosu, Tarif Ekle sayfasına form ekledim. Telefonda menü alt alta gelecek şekilde düzenlendi.

### Hafta 3

Birkaç yemek tarifi eklendi: krep, domatesli makarna ve mermer kek. Forma zorluk seçimi ve vejetaryen kutusu geldi. Form artık JavaScript ile kontrol ediliyor, boş ya da hatalı alanlar kırmızı oluyor ve uyarı çıkıyor.

### Hafta 4

Formdan eklenen tarifler localStorage ile tarayıcıda saklanıyor. Kaydedilen tarifler Tarifler sayfasındaki tabloda ve altında ayrıntılarıyla listeleniyor, sayfa yenilense de kaybolmuyor.

### Hafta 5

Eklenen tariflerin yanına Sil düğmesi geldi, silmeden önce onay soruluyor. Damla çikolatalı kurabiye tarifi fotoğrafıyla eklendi. Sitenin renklerini değiştirdim ve Hakkında sayfasına footer ekledim.

### Hafta 6

Eklenen tarifler artık düzenlenebiliyor. Düzenle düğmesine basınca tarif forma geliyor, değişiklikler kaydedilince Tarifler sayfasına dönülüyor. Ana sayfaya Grid ile tarif kartları ekledim, telefonda kartlar alt alta diziliyor.

### Hafta 7

Ne Pişirsem? sayfası eklendi. Elindeki malzemeleri virgülle yazınca o malzemelerin geçtiği tarifler listeleniyor, her tarifte kaç malzemenin tuttuğu da yazıyor. Formdan eklenen tarifler de aramaya dahil.

### Hafta 8

Tarifler sayfasına kategori seçimi ve tarif arama ekledim. Kategori seçince ya da arama kutusuna yazınca tabloda sadece uyan tarifler kalıyor. Tablo satırları sırayla renkli oldu, renkleri CSS değişkenlerine taşıdım ve telefon görünümünü kontrol ettim.
