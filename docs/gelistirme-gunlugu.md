# Geliştirme Günlüğü

Yeni kayıtlar sona eklenir. Her kayıt ne yapıldığını, ne öğrenildiğini ve karşılaşılan sorunların nasıl çözüldüğünü anlatır.

## 6 Ekim 2026

### Rakip incelemesi

Türkiye mağazasındaki dört uygulamanın sayfaları incelendi.

| Uygulama | İndirme | Puan (oy) | Sunduğu | Yorumlardaki zayıf nokta |
|---|---|---|---|---|
| Tactico | 50 B+ | 3,7 (427) | Yalnızca XOX, online düello, 500+ oyuncu kartı | Her maçtan sonra 30 sn reklam, çift eşleşme hatası, tek mod |
| Futbolcuyu Tahmin Et | 100 B+ | 4,45 (1.300) | 6000 seviye, çevrimdışı, jeton ekonomisi | Az bilinen oyuncular "imkânsız" |
| Futbol Quiz: Ultimate Test | 5 B+ | 4,7 (64) | Çok modlu, 1v1, oda kodu | "Rakip bulunamadı", zorluk seviyesi yok |
| Guess Football Teams | 1 Mn+ | 4,68 (12.704) | Tek mekanik, çevrimdışı | İçerik bir günde bitiyor |

Çıkarılan dersler:

- Online XOX'a talep var; rakibin puanını hatalar ve zorunlu reklam düşürüyor.
- Az oyuncuyla eşleşme bulunamıyor; bot ve arkadaş daveti şart.
- Elle hazırlanan içerik bitiyor; içerik veriden üretilmeli.
- Bir Tactico kullanıcısı "iki takım seç, ikisinde de oynamış oyuncuyu ilk söyleyen kazanır" modunu açıkça istiyor.

Sorun ve çözüm: Mağaza sayfaları sayfa okuma aracıyla alınamadı. Sayfalar doğrudan indirilip içindeki yapısal veri ve açıklama alanı ayrıştırıldı.

### Veri kaynaklarının ölçülmesi

Wikidata ve transfermarkt-datasets aynı sorularla sınandı.

| Ölçüt | Wikidata | transfermarkt-datasets |
|---|---|---|
| Ölçek | 392 bin futbolcu, 263 bininde takım kaydı | 50 bin oyuncu, 175 bin transfer |
| Zaman derinliği | Tüm tarih | Yalnızca 2012 sonrası oynayanlar |
| Galatasaray–Fenerbahçe ortak oyuncu | 63 | 11 |
| Hagi, Hakan Şükür, Alex, Sergen Yalçın | Var | Yok |
| Galatasaray'ın 2023 sonrası transferleri | 60'ın 27'si | Tamamı |

- Sonuç: tek kaynak yetmiyor. Güncel dönem için Transfermarkt seti, tarih için Wikidata gerekli.
- Wikidata'daki serbest lisanslı fotoğraflar ölçüldü: Türk kulüplerinde oynamış oyuncuların %37'sinde var; çok tanınmışlarda %98, tanınmışlarda %82.
- 200 fotoğraflık örneklemde lisansların yaklaşık %70'i CC BY-SA, %15'i CC BY, %13'ü CC0 ya da kamu malı.
- Rastgele ızgara kurulamayacağı görüldü: tanınmış oyuncu şartıyla sekiz büyük Türk kulübünden rastgele kurulan ızgaraların %35'i, on altı kulüpte %1'i geçerli çıktı.

Sorun ve çözüm: Resmî Wikidata sorgu servisi kesintideydi ve dakikada bir isteğe izin veriyordu. QLever aynasına geçildi; aynı sorgular saniyeler içinde çalıştı.

### Adım 1 — Veri hattı

- İki kaynak, Wikidata'da kayıtlı Transfermarkt kimlikleriyle birleştirildi. 219 kulübün 217'si ve kapsamdaki 19.242 Transfermarkt oyuncusunun 17.654'ü doğrudan kimlikle eşleşti.
- Kimliği olmayan oyuncularda doğum tarihi ve isim kullanıldı; bu yolla yalnızca 28 oyuncu eşleşti.
- Çok branşlı kulüp kayıtlarına bağlanmış futbolcular (örnek: 78 oyuncu "Galatasaray SK" kaydında) otomatik olarak futbol takımına bağlandı.
- Tarihî ülkeler ve Transfermarkt'ın ülke yazımları için düzeltme tabloları kuruldu.
- Bilinen cevap testleri yazıldı: dört büyüklerin dördünde de oynayanlar Sergen Yalçın ve Burak Yılmaz çıkıyor; Hagi'nin kulüpleri Real Madrid, Brescia, Barcelona ve Galatasaray.

Öğrenilenler:

- İlk tasarımda eşleştirme doğum tarihi ve isimle yapılacaktı. Wikidata'nın Transfermarkt kimliklerini tuttuğu fark edilince bu yöntem yedeğe alındı; kimlikle eşleştirme çok daha sağlam.
- Wikidata'da "lig" alanı kirli: oyuncular, maçlar ve sezonlar da aynı alana bağlanmış. Kulüp kapsamı Transfermarkt setinden alındı.
- Oyuncu adlarında Transfermarkt adı öne alındı; Wikidata'nın Türkçe etiketi "Alex" yerine "Alexsandro de Souza" veriyordu.

## 7 Ekim 2026

### Adım 2 — Veri temizliği, bilinirlik puanı ve ızgaralar

Veri sorunları ve kurallar:

- Wikidata'da 2026 başlangıçlı 288 doğrulanmamış kayıt bulundu (Salah → Trabzonspor, Leão → Galatasaray gibi). Yalnızca Wikidata'dan gelen ve içinde bulunulan yıl başlayan kayıtlar atılıyor.
- Transfermarkt setinin de eksiksiz olmadığı görüldü: emekli oyuncuların transfer satırları yok, Mandžukić'in Atlético Madrid sezonunun maç kayıtları yok. Bu boşlukları Wikidata dolduruyor; bu yüzden 2013 sonrası Wikidata kayıtları toptan atılmadı.
- Tarihsiz Wikidata kayıtlarında hem doğru hem yanlış örnekler çıktı. Karar: bunlar cevap olarak kabul edilir ama ızgara kurarken sayılmaz.
- Erkek takımına bağlanmış kadın futbolcular kapsam dışı bırakıldı.
- Tamamı küçük harfle yazılmış 77 oyuncu adı düzeltildi.

Bilinirlik puanı:

- İlk sürüm yalnızca Vikipedi dil sayısı, piyasa değeri ve millî maça dayanıyordu. Metin Oktay ile orta düzey bir yabancı oyuncu aynı bantta çıktı.
- Türkçe Vikipedi okunma sayısı eklendi. Son 60 günde Metin Oktay 13.891, Iulian Filipescu 296 kez okunmuş.
- Puan artık pazar bazında tutuluyor; başka bir ülke için o ülkenin Vikipedi'siyle ayrı puan üretilebilir.

Okunma sayılarını çekerken yaşananlar:

| Deneme | Sonuç |
|---|---|
| Başlık başına bir istek, sekiz paralel kanal | Kısa sürede 429 (çok fazla istek) hatası |
| 50 başlıklık toplu istek, tek kanal | Çalıştı ama 50 başlık yaklaşık 20 saniye sürdü |
| Toplu istek, üç paralel kanal | 4.150 oyuncudan sonra yine 429 |
| Toplu istek, isteklerde depo adresi kimlik olarak | 50 başlık 1–2 saniye; 15.567 oyuncu birkaç dakikada tamamlandı |

Ders: Wikimedia kimliksiz istemcileri sıkı kısıtlıyor. İsteklerde iletişim bilgisi göndermek hem kurala uygun hem çok daha hızlı.

Izgara üretimi:

- İlk üreticide Fenerbahçe ve Galatasaray ızgaraların yaklaşık %70'inde çıktı, çünkü kulüpler arası ortak oyuncuların çoğu bu kulüplerden geçiyor.
- Bir başlığın bir seviyedeki ızgaraların en çok %30'unda yer almasını sağlayan sınır eklendi.
- Rastgele satır seçimi çoğu denemede boşa gidiyordu. Her satırı, kalan sütun adayları yetecek şekilde seçen yönlendirilmiş örneklemeye geçildi; seviye başına 1.500 ızgara birkaç saniyede üretiliyor.
- Sonuç: Türkiye pazarı için üç seviyede 1.500'er, toplam 4.500 ızgara.

Çok dilli ve çok pazarlı şema:

- Uygulamanın yurt dışında da çalışması istendi. `name_tr` gibi dile özgü sütunlar kaldırıldı; kulüp ve ülke adları dil sütunlu tablolara taşındı.
- Bilinirlik puanı ve ızgaralar pazar boyutu kazandı. Türkiye, yapılandırma dosyasındaki ilk pazar.

### Adım 4 — Uygulama

Kural motoru (`packages/game-core`):

- Maç akışı, bitiş koşulları ve çekilme yazıldı.
- Bot eklendi: kazandıran ve engelleyen hücreyi tanıyor, cevabını tanınmış oyunculardan seçiyor.
- Ad sadeleştirme TypeScript'e de yazıldı. Python sürümüyle 214 adlık ortak dosya üzerinden karşılaştırıldı; tek fark (görünmez bir birleştirici karakter) Python tarafı düzeltilerek giderildi.

Uygulama iskeleti:

- Expo SDK 57 projesi kuruldu, şablonun örnek ekranları ve lisans dosyası kaldırıldı.
- Çok dilli altyapı kuruldu: cihaz dili desteklenmiyorsa İngilizce. Çeviri dosyalarının aynı anahtarları ve aynı değişkenleri taşıdığını bir test denetliyor.

Veritabanı ve ekranlar:

- Veri hattı uygulama için küçültülmüş bir veritabanı üretiyor (13 MB) ve içinde ad araması için tam metin dizini var. "calhan" yazınca Hakan Çalhanoğlu bir milisaniyenin altında bulunuyor.
- Sorgular yazıldı ve gerçek veritabanına karşı test edildi: pazar seçimi, ızgara yükleme, arama, cevap doğrulama, bot seçenekleri.
- Ana ekran ve maç ekranı yazıldı: zorluk seçimi, bota karşı ya da aynı cihazda iki kişi, hücreye dokununca arama, 20 saniyelik sayaç, sonuç.

Sorunlar ve çözümleri:

| Sorun | Çözüm |
|---|---|
| Tip denetimi, stil dosyası içe aktarımını tanımadı | Expo'nun geliştirme sunucusu başlarken ürettiği tip dosyası eksikti; dosya üretilince geçti |
| Lint, şablondan gelen tema kancasında efekt içinde durum güncellemesini hata saydı | Kanca, dış kaynak aboneliğiyle yeniden yazıldı |
| Test dosyası Node modüllerini tanımadı | Node tip tanımları eklendi |
| Lint ilk çalıştırmada kendi kurduğu paketi bulamadı | İkinci çalıştırmada düzeldi |

Doğrulama durumu:

- Geçenler: 23 veri testi, 24 kural motoru testi, 22 uygulama testi, tip denetimi, lint, Android paketleme.
- Yapılmayan: uygulama gerçek cihazda ya da tarayıcıda görülerek denenmedi.

### Oyun hissi ve arayüz teknolojisi

Arayüzün iddialı olması istendi. Şu anki ekranlar işlevsel bir iskelet; görsel kimlik ve oyun hissi ayrı bir adım olarak plana eklendi (Adım 4B).

- Teknoloji seti onaylandı: Skia, Reanimated, Lottie, expo-haptics, expo-audio. Hepsinin Expo SDK 57 tarafından sürüm sabitlendiği denetlendi.
- Oyun motoru kullanılmayacak: sıra tabanlı, isim yazmaya dayalı bir oyunda motor yük getirir.
- Rive değerlendirildi ama eklenmedi; Expo SDK 57 sürümünü sabitlemiyor.
- Görsel yön "gece stadyumu" olarak seçildi. Diğer seçenekler çıkartma albümü, temiz ve sportif, retro arcade idi.

### Belgeleme

Yapılan işlerin düzenli belgelenmesi istendi. `docs` altına belge dizini, teknik mimari ve bu günlük eklendi; her adımda güncellenecek.

### Adım 4'ün cihaz denemesi

Uygulama telefonda Expo Go ile açıldı ve denendi; hata görülmedi. Adım 4 tamamlandı.

### Adım 4B — Gece stadyumu tasarım dili, ilk sürüm

- Tasarım kuralları `tasarim-dili.md` belgesine yazıldı: renkler, tipografi, bileşenler, hareket, titreşim, ses, erişilebilirlik.
- Yazı tipi olarak Barlow Condensed (başlık) ve Barlow (gövde) seçildi; spor ve skor tabelası havası veriyor, Türkçe karakterleri destekliyor.
- Taraf renkleri mavi ve kehribar seçildi. Kırmızı bilerek taraf rengi yapılmadı; hata ve süre uyarısına ayrıldı.
- Açık tema kaldırıldı; uygulama yalnızca koyu görünümle çalışıyor.
- Stadyum zemini ve sayaç halkası Skia ile çizildi. Hücre alma, sonuç ve kazanma animasyonları Reanimated ile yapıldı.
- Sesler şimdilik kodla üretildi (düdük, doğru, yanlış, tik, kazanma). Yer tutucudur.

Sorunlar ve çözümleri:

| Sorun | Çözüm |
|---|---|
| Lint, animasyon değerine doğrudan atamayı hata saydı | Reanimated'in `.get()` ve `.set()` yöntemlerine geçildi |
| React Native'in yeni sürümünde `absoluteFillObject` yok | `absoluteFill` kullanıldı |
| Skia belgelerinin adresleri değişmişti | Kurulu paketin tip tanımları okunarak API doğrulandı |
| npm, Skia'nın kurulum betiğini çalıştırmadı | Expo Go için gerekmiyor; yerel derleme öncesi onay gerektiği belgeye yazıldı |

Doğrulama: tip denetimi, lint, 22 uygulama testi ve Android paketleme geçiyor. Görünüm cihazda henüz incelenmedi.

### Adım 4B — İkinci sürüm: EA FC Ultimate Team çıtası

Birinci sürüm telefonda incelendi ve yetersiz bulundu. Dört başlığın dördü de zayıf olarak işaretlendi: oyun gibi değil, animasyonlar zayıf, ızgara çekici değil, renk ve yazı oturmamış. Hedef çıta EA FC Ultimate Team olarak seçildi.

Çıkarılan ders: birinci sürüm ekranı görmeden, yalnızca renk ve yazı tipi değiştirerek yazılmıştı. Bu bir yeniden boyamaydı, tasarım değildi. Oyunun merkezindeki nesne (hücre) kendi başına çekici olmadıkça hiçbir renk paleti oyun hissi vermiyor.

Yapılanlar:

- Palet değişti: nötr koyu zemin, marka vurgusu olarak volt yeşili, taraflar için altın ve mavi metalik kaplamalar.
- Başlık yazısı eğik ve daha kalın yapıldı (Barlow Condensed ExtraBold Italic).
- Alınan hücre metalik oyuncu kartına dönüştü. Bunun için arama ve bot cevabı artık oyuncunun mevkisini ve bayrağını da taşıyor.
- Izgara zemini tek Skia tuvaline alındı; kartlar ve efektler ayrı katmanlarda.
- Kural motoruna kazanan üçlüyü bulan işlev eklendi; kazanan kartlar vurgulanıyor.
- Yeni animasyonlar: kart gelişi, kıvılcım, sarsılma, damga, skor sıçraması, sayaç atışı, sonuç perdesi, konfeti.
- İki yeni yer tutucu ses: tok vuruş ve hışırtı.
- Skia'nın kurulum betiği onaylandı ve çalıştırıldı; yerel derleme için gereken dosyalar yerinde.

Önizleme arayışı:

- Bu makinede Android emülatörü yok.
- Web önizlemesi denendi ve bırakıldı: Skia ve veritabanı kütüphanesinin web kurulumu belirsiz ve uzun.
- Karar: görünüm, telefondan atılan ekran görüntüleriyle incelenecek.

Doğrulama: tip denetimi, lint, 22 uygulama testi, 24 kural motoru testi ve Android paketleme geçiyor. Görünüm henüz incelenmedi.

### Tasarımın kabulü ve yön değişikliği

- İkinci tasarım sürümü incelendi ve "bu şekilde kalabilir" denerek kabul edildi. Adım 4B kapandı.
- Oyuncu görselleri (Adım 3) ertelendi. Sıradaki iş sunucu tarafı: hesaplar, online maç, maç geçmişi.

Bu oturumda verilen kararlar:

| Konu | Karar | Diğer seçenekler |
|---|---|---|
| Sunucu veritabanı | SQLite | PostgreSQL |
| Giriş yöntemleri | Misafir, e-posta ve şifre, Google, Apple; hepsi | Yalnızca misafir ve e-posta; yalnızca misafir ve Google/Apple; kullanıcı adı ve şifre |
| Botun görünümü | Gerçek oyuncu gibi, rastgele adla | Bot olduğu belli olsun |

Botun gerçek oyuncu gibi görünmesi için "oyuncuyu yanıltır, fark edilirse güven kaybettirir" uyarısı yapıldı; karar bu bilinerek verildi.

### Adım 5A — Hesaplar

Sunucu:

- `server` çalışma alanı kuruldu: Node.js 24, Fastify, Node'un kendi SQLite modülü. Derleme adımı yok; TypeScript `tsx` ile çalışıyor.
- Uygulama ile sunucunun paylaştığı tipler ve doğrulama kuralları `packages/protocol` paketine alındı.
- Misafir, kayıt, giriş, çıkış, hesap bilgisi ve kullanıcı adı değiştirme uçları yazıldı.
- Google ve Apple kimlik jetonları `jose` ile, sağlayıcının açık anahtarlarına karşı doğrulanıyor.
- Sunucu gerçekten çalıştırılıp denendi: misafir açıldı, kayıtla yerinde dönüştü, eski oturum düştü.

Uygulama:

- Açılışta saklanan oturum denenir; yoksa ya da geçersizse yeni misafir açılır; sunucu yoksa uygulama çevrimdışı kalır ve offline oyun çalışır.
- Jeton cihazın güvenli deposunda saklanır.
- Ana ekranın sağ üstüne hesap rozeti, ayrıca kayıt ve giriş formlu bir hesap ekranı eklendi.
- Geliştirme sırasında sunucu adresi Expo'nun çalıştığı bilgisayardan kendiliğinden bulunur.

Tasarım tercihleri ve gerekçeleri:

| Tercih | Gerekçe |
|---|---|
| Oturum için imzalı jeton (JWT) yerine rastgele jeton | Tek jeton türü, yenileme akışı yok, anında iptal edilebiliyor; bu ölçekte veritabanı sorgusu yük değil |
| Şifre için scrypt | Node'un içinde geliyor; yerel derleme gerektiren ek paket yok |
| Kullanıcı adında aksan gözetmeyen benzersizlik | "Çağrı" ile "Cagri" gibi karıştırılabilecek adları engeller |
| Misafirin yerinde dönüşmesi | Kayıt olan oyuncu geçmişini ve puanını kaybetmez |
| Doğrulama şeması için ek kütüphane kullanılmadı | Fastify'ın kendi şema doğrulaması yetiyor; bağımlılık az kalıyor |

Sorunlar ve çözümleri:

| Sorun | Çözüm |
|---|---|
| Testler geçtiği hâlde sunucu açılmadı: ortak paketten dışa aktarılan adlar bulunamadı | Ortak paketler modül türünü belirtmiyordu; test aracı bunu hoş görüyor, Node görmüyor. Paketlere modül türü eklendi |
| Uygulama testleri kısa yol takma adını (`@/`) tanımadı | Test aracına takma ad ayarı eklendi |
| Kabukta, içinde ters tırnak geçen çok satırlı komutlar ayrıştırılamadı | Bu tür içerik dosya düzenleme aracıyla yazıldı |

Ders: testlerin geçmesi sunucunun açıldığını göstermez. Sunucu her dilimde gerçekten çalıştırılıp bir istekle denenmeli.

Doğrulama: 20 sunucu, 31 uygulama, 24 kural motoru testi; tip denetimi, lint ve Android paketleme geçiyor. Hesap ekranı telefonda henüz denenmedi.

### Adım 5A — Giriş akışının yeniden yazılması

Hesap ekranı telefonda denendi ve yedi düzeltme istendi. Hepsi uygulandı.

| İstek | Yapılan |
|---|---|
| Google ve Apple girişi sonraya | Uygulama tarafı ertelendi; sunucu tarafı duruyor |
| Şifre alanı klavyenin altında kalıyor, içerik düzgün değil | Giriş ve kayıt ayrı form ekranlarına taşındı. Form, klavye yüksekliği kadar alt boşluk ekliyor ve odaklanan alanı yukarı kaydırıyor |
| İlk açılışta misafir ya da giriş seçeneği çıksın | Sormadan misafir açma kaldırıldı; karşılama ekranı eklendi |
| Misafir, çıkış yapmadan hesap açamasın | Misafirin yerinde dönüşmesi kaldırıldı. Sunucu, oturum açıkken gelen kayıt ve giriş isteklerini reddediyor |
| Kullanıcı adı güncellenemesin | Değiştirme ucu ve formu kaldırıldı |
| Şifre için kalıp olsun | En az 8 karakter, büyük harf, küçük harf, rakam. Kayıt ekranında kurallar yazdıkça işaretleniyor |
| Açılışta tanıtım ekranı olsun | Üç sayfalık tanıtım eklendi; bir kez gösteriliyor |

Aynı oturumda gelen ek kural: misafir her açılışta giriş ekranını görür ve "misafir olarak devam et" dediğinde aynı misafir hesabı açılır; e-postayla giren bir daha giriş ekranı görmez.

Bunun için cihazda iki ayrı jeton tutuluyor: misafir jetonu kalıcı, üye jetonu yalnızca giriş yapılmışken var. Misafirin "çıkışı" sunucudaki misafir oturumunu kapatmıyor, yalnızca karşılama ekranına döndürüyor.

Tasarım notları:

- Şifre kuralı varsayılanını ben seçtim (özel karakter şartı yok); kural tek yerde, ortak pakette duruyor.
- Klavye için hazır kütüphane kullanılmadı, çünkü Expo Go içinde gelmiyor ve uygulama şu an Expo Go ile deneniyor.
- Ekranların açılıp kapanması Expo Router'ın korumalı yığınına bırakıldı; elle yönlendirme yok. (Bu karar bir sonraki başlıkta geri alındı.)

Geri alınan iş: bir önceki dilimde yazılan "misafir kayıt olunca yerinde kalıcı hesaba dönüşür" davranışı ve kullanıcı adı değiştirme. İkisi de istenmeden eklenmişti. Sonucu: misafirken oynanan maçlar üye hesabına taşınmayacak.

Doğrulama: 19 sunucu ve 40 uygulama testi, tip denetimi, lint, Android paketleme geçiyor. Sunucu çalıştırılıp kurallar canlı denendi: misafirken kayıt 409, zayıf şifre 400, çıkış yapılmış kayıt 200, misafir jetonu sonrasında hâlâ geçerli, kullanıcı adı değiştirme 404. Yeni ekranlar telefonda henüz denenmedi.

### Adım 5A — Açılışta takılma

Yeni giriş akışı telefonda açıldığında uygulama açılış ekranında takılı kaldı. Hata cihazda görülmeden, kod okunarak arandı; kesin neden doğrulanamadı. Takılmaya yol açabilecek üç nokta bulundu ve üçü de kaldırıldı.

| Olası neden | Yapılan |
|---|---|
| Açılış ekranının kapanması hesap durumunun yüklenmesine bağlanmıştı; yükleme bitmezse ekran hiç kapanmıyordu | Açılış ekranı yeniden yalnızca yazı tipleri yüklenince kapanıyor (son çalışan sürümdeki davranış) |
| Kayıtlı oturum okunurken oluşan bir hata yakalanmıyordu; hesap durumu sonsuza kadar "yükleniyor" kalıyordu | Hata yakalanıyor, terminale yazılıyor ve uygulama tanıtım ekranından devam ediyor |
| Tanıtımın bitişi önce cihaza yazılıyor, sonra ekrana yansıyordu; yazma başarısız olursa tanıtımdan çıkılamıyordu | Önce ekran ilerliyor, yazma hatası akışı durdurmuyor |

Ek olarak ekran koruması değişti. Expo Router'ın korumalı yığını bırakıldı; her ekran artık `EntryGate` ile sarılı. Kapı, hesap durumuna göre dört sonuçtan birini verir: yükleniyor, tanıtım, karşılama, oyun. Ekran kendi grubunda değilse doğru ekrana yönlendirir. Neden: korumalı yığında ilk ekranın kendisi kapalıyken ne olacağı cihazda doğrulanamıyordu; açık yönlendirme adım adım izlenebiliyor.

Küçük ekler: hesap durumu yüklenirken dönen bir gösterge çıkıyor; "misafir olarak devam et" düğmesi sunucu beklenirken "Bağlanıyor…" yazıyor.

Doğrulama: 44 uygulama testi (giriş kararı için 4 yeni), tip denetimi, lint, Android paketleme geçiyor. Bu araçlar çalışma anındaki bir takılmayı yakalayamaz; düzeltme telefonda henüz doğrulanmadı.

### Android emülatörü ve açılış hatasının kök nedeni

Telefondaki hatayı uzaktan okumak mümkün olmadı (Expo Go'nun JS motoru uzaktan hata ayıklamaya izin vermiyor). Bunun üzerine bilgisayara Android emülatörü kuruldu.

Kurulum:

| Bileşen | Yer | Not |
|---|---|---|
| Android SDK (platform araçları, emülatör, Android 16 sistem görüntüsü) | `%LOCALAPPDATA%\Android\Sdk` | Yaklaşık 6 GB |
| JDK 17 (taşınabilir) | `%LOCALAPPDATA%\Android\jdk-17` | Yalnızca SDK araçları için. Sistemdeki Java 8'e ve PATH'e dokunulmadı |
| Sanal cihaz `sportapps` | `%USERPROFILE%\.android\avd` | Pixel 7, Android 16, Türkçe |

Android SDK lisansları kurulum sırasında kabul edildi. Kullanım komutları [teknik-mimari.md](teknik-mimari.md) içinde.

Kök neden: önceki sürüm emülatörde çalıştırılınca takılma birebir yeniden üretildi. `expo-sqlite`'ın `SQLiteProvider` bileşeni yalnızca çocukları değiştiğinde yeniden çizilmiyor; karşılaştırması `children`'ı yok sayıyor. Önceki sürümde "yazı tipleri hazır" bilgisi bu bileşenin içinden bir alt bileşene prop olarak geçiyordu. Bilgi alt bileşene hiç ulaşmadı, açılış ekranı da hiç kapanmadı. Bir önceki başlıktaki düzeltme bu yapıyı zaten kaldırmıştı; emülatörde ilk açılış, ikinci açılış ve Türkçe açılış doğrulandı.

Kural: `DatabaseProvider` altına yalnızca sabit öğe konur; değişen bilgi context ile taşınır.

Emülatörde bulunan diğer hatalar:

| Hata | Neden | Düzeltme |
|---|---|---|
| Kayıt ya da girişten sonra ekran dönen göstergede kalıyor | Kapı, önce üst ekranları kapatıp sonra yönlendiriyordu; iki adım yarışıyordu | Yığın tek adımda sıfırlanıyor |
| Düğmelerde son kelime görünmüyor ("GİRİŞ YAP" yerine "GİRİŞ") | Android, eğik başlık yazı tipini harf aralığıyla birlikte dar ölçüyor; son kelime görünmeyen ikinci satıra düşüyor | Düğme yazısı ve damga yazısı satırı dolduruyor; genişlik artık ölçüme bağlı değil |
| Geliştirme modunda ekranı kapatan Skia uyarıları | Eski yol çizim arayüzü kullanılıyordu | Yeni yol kurucu arayüzüne geçildi |

Emülatörde doğrulanan akış: tanıtım, karşılama, hesap oluşturma (klavye açıkken alanlar görünür), çıkış, giriş, ana ekranda geri tuşu (uygulamadan çıkar), üye olarak yeniden açılış (doğrudan ana ekran), misafir olarak yeniden açılış (karşılama), maç ekranı.

Not: emülatör pencereli ve donanım hızlandırmalı çalışırken ekran kartı bağlamı kaybolunca çöktü. Gözetimsiz çalışmada penceresiz ve yazılım tabanlı çizimle başlatılıyor.

### Adım 5B ve 5C — Online maç ve arkadaş odası

Online maç baştan sona yazıldı. Ayrıntılar [teknik-mimari.md](teknik-mimari.md) içindeki "Online maç" bölümünde.

Kararlar (soru sormadan, en az riskli seçenekle verildi):

| Konu | Karar | Neden |
|---|---|---|
| Maçın sahibi | Sunucu | Uygulamaya güvenilirse hile kolaylaşır; sunucu cevabı kendi veritabanında doğruluyor |
| Bağlantı | WebSocket, Fastify eklentisiyle | Ücretsiz, sunucuya ek servis gerektirmiyor |
| Ortak sorgular | Yeni `packages/football-data` paketi | Uygulama ile sunucu aynı SQL ile doğruluyor; iki ayrı kopya zamanla ayrışırdı |
| Eşleştirme sırası | Pazar ve zorluk başına | Farklı zorluk seçenleri aynı ızgarada buluşturmak haksız olurdu |
| Bot bekleme süresi | 6–11 saniye, rastgele | Kısa bekleme; sabit süre botu ele verirdi |
| Bot adı | Pazara göre ad havuzu; üçte biri misafir adı biçiminde | Gerçek oyuncuların çoğu misafir adı taşıyor, bot arada kaybolmalı |
| Botun kaçırdığı sıra | Çoğunlukla yanlış ama akla yatkın bir cevap, bazen süre dolması | Her seferinde süreyi dolduran rakip inandırıcı değil |
| Kopma payı | 30 saniye | Kısa ağ kesintisini affeder, rakibi uzun bekletmez |
| Arkadaş odası kodu | Beş karakter, karışan harfler yok | Sesli söylenip yazılabilir |
| Maç geçmişi | Bu adımda yapıldı | Bot seviyesini oyuncuya göre ayarlamak için sonuçlara ihtiyaç vardı |

Emülatörde doğrulananlar: rakip arama ekranı, bota karşı online maç ("canaslan", "muratcimbom" gibi adlarla), oda koduyla ikinci bir oyuncuya karşı maç (emülatör arayüzden üç doğru cevap verip kazandı), ağ kesilince "yeniden bağlanılıyor" uyarısı ve ağ gelince maçın sürmesi, hesap ekranında maç geçmişi.

Yan değişiklikler:

- Ana ekran kaydırılabilir oldu; "nasıl oynanır" bölümü kaldırıldı (tanıtım ekranı aynı işi görüyor), yerine online ve arkadaş kartları geldi.
- Maç ekranı, yerel ve online maçın ortak kullandığı bir görünüme ayrıldı.
- Türkçede "ONLİNE" yazımı yerine başlıklarda "ONLINE" kullanıldı.

Dikkat: yeni çalışma alanı paketi eklendiği için çalışan Expo sunucusu yeniden başlatılmalı (`npx expo start`); yoksa "Unable to resolve @sportapps/football-data" hatası verir.

### Adım 3 ve 7 — Oyuncu görselleri (yerel yapay zekâ)

Ertelenen görsel işi yapıldı: pilot, yöntem seçimi, toplu üretim ve uygulamaya bağlama. Hattın ayrıntısı [teknik-mimari.md](teknik-mimari.md) içindeki "Görsel hattı" bölümünde.

Kararlar (soru sormadan, ücretsiz ve en az riskli seçenekle verildi):

| Konu | Karar | Neden |
|---|---|---|
| Fotoğraf kaynağı | Wikimedia Commons, yalnızca CC0, kamu malı, CC BY ve CC BY-SA | Değiştirilmiş kopyaya izin veren tek kaynak; yönelim belgesindeki kararla aynı |
| Yöntem | Yerel ekran kartında SDXL ile çizime çevirme | Ücretsiz, veri bilgisayardan çıkmıyor, ticari kullanıma izin veren lisans |
| Benzerliği koruma | ControlNet, yalnızca baş bölgesinin kenar çizgileriyle | Yüz hatları kalıyor, giysi ve arka plan serbestçe yeniden çiziliyor |
| Logolar | Çizimden önce arka plan düz renge, giysi tek renge çevriliyor | "Gerçek logo yok" kuralı; forma armaları ve sponsor panoları çizime geçmiyor |
| Kart görünümü | Arka planı saydam kesim, kartın metalik zemini üstünde | EA FC kartlarındaki görünüm; koyu kare bir fotoğraf kartın içinde yama gibi dururdu |
| Yüz tanıma modeli | Kullanılmadı | Benzerliği artıran hazır modellerin lisansı ticari kullanıma izin vermiyor |
| Dağıtım | Görselleri sunucu veriyor, uygulama cihazda saklıyor | 1.000'den fazla görsel uygulama paketini onlarca MB büyütürdü |
| Kaynak gösterme | Uygulamada "Görsel kaynakları" ekranı | CC BY ve CC BY-SA yazar ve lisansın gösterilmesini şart koşuyor |

Pilotta denenenler:

| Deneme | Sonuç |
|---|---|
| Klasik filtre (kenar koruyan yumuşatma, renk azaltma, çizgi) | Fotoğrafın posterleşmiş hâli; logolar, yazılar ve arka plan aynen kalıyor. Elendi |
| Model, güç 0,50 | Fazla fotoğraf gibi; armalar okunuyor |
| Model, güç 0,74 | Çizim tarzı güçlü ama benzerlik kayboluyor |
| Model, güç 0,66 ve ön temizlik | Seçildi: tanınır yüz, düz forma, temiz kesim |

Yolda çözülen sorunlar:

| Sorun | Çözüm |
|---|---|
| Model indirmesi takıldı | Hugging Face'in yeni aktarım katmanı kapatıldı; büyük dosyalar çok bağlantılı indiriciyle alındı |
| Sponsor panoları ve armalar çizime geçti | Çizimden önce arka plan ayırma ve giysiyi tek renge çevirme |
| Baş elipsinin dışındaki saç forma sanıldı | Çene çizgisinin üstü olduğu gibi bırakılıyor |
| Büyük yüzlerde "yüz yok" | Algılayıcı büyük yüzde güvenini yitiriyor; görüntü üç ölçekte taranıyor |
| Kenara yakın duran oyuncu eleniyordu | Kırpma kutusu fotoğrafın içine kaydırılıyor; çizim sonradan yüze göre ortalanıyor |
| Yakın çekim portreler eleniyordu | Kenarlar düz renkle dolduruluyor; kesik omuzlar kartta isim bandının altında kalıyor |
| Düşük çözünürlüklü kaynakta yüz başkasına benziyor | 300 pikselden küçük kaynaktan görsel üretilmiyor |
| Kadrajda iki kişi, tam profil, kesik baş | Otomatik eleniyor |

Sonuç (Türkiye pazarı, bilinirlik 32 ve üzeri, 7 Ekim 2026): 1.889 oyuncudan 1.232'sinin görseli üretildi (%65). Toplam boyut 26 MB, görsel başına ortalama 18 KB. Üretim yaklaşık iki buçuk saat sürdü; hata veren görsel olmadı.

| Aşama | Oyuncu |
|---|---|
| Izgaralarda cevap olabilen | 1.889 |
| Commons fotoğrafı olan | 1.665 |
| Serbest lisanslı | 1.647 |
| Otomatik elemeden geçen | 1.322 |
| Kaynağı yeterince büyük olan, görseli üretilen | 1.232 |

Elenenler: yüz bulunamayan ya da çok küçük 119, başı kadrajdan taşan 88, tam profil 68, kadrajda ikinci kişi 50, düşük çözünürlük 90, serbest olmayan lisans 18.

| Bilinirlik | Görseli olan |
|---|---|
| 60 ve üzeri | 277 / 378 (%73) |
| 50–59 | 255 / 356 (%71) |
| 42–49 | 267 / 427 (%62) |
| 32–41 | 433 / 728 (%59) |

Lisans dağılımı: CC BY-SA 4.0 427, CC BY-SA 3.0 322, CC BY 2.0 136, CC BY 3.0 88, CC BY 4.0 62, CC0 58; kalanı diğer CC BY, CC BY-SA sürümleri ve kamu malı.

Kalite: 60 görsellik rastgele örneklemde 55 kadarı iyi, birkaçı (yarı profil ya da zayıf kaynak) vasat. Görseller tek tek elle gözden geçirilmedi. Görsel başına süre güç sınırlı çalışan RTX 5080 Laptop'ta yaklaşık 7–10 saniye; maliyet yalnızca elektrik.

Uygulama tarafı: kart, görseli olan oyuncuda görseli metalik zeminin üstünde gösteriyor; görsel yoksa eski hâliyle kalıyor. Emülatörde gerçek bir maçta doğrulandı.

Aynı oturumda yapılan küçük düzeltmeler:

- Türkçe arayüzde yabancı adlar artık Türkçe kuralla büyütülmüyor ("MANCHESTER CITY", "LIVERPOOL"); yerli kulüp, ülke ve yerli oyuncu adları Türkçe kuralla büyütülüyor ("BEŞİKTAŞ", "BREZİLYA").
- Kartta iki kelimelik adların ikinci kelimesi kayboluyordu; ad artık bandın tamamına yayılıyor.

### Yeni oyun modları — plan, istatistikler ve Kart Düellosu

Kullanıcı iki YouTube videosunu (indirmeden, yalnızca sayfa bilgisi ve önizleme kareleriyle) inceletti ve uygulamanın yalnızca XOX olmayacağını, bu videolardaki gibi oyunlar da içereceğini söyledi. Kurallar kullanıcının düzeltmeleriyle netleşti, önerdiğim yedi mod da istendi. Dokuz modun kuralları ve yapım sırası [oyun-modlari.md](oyun-modlari.md) belgesinde.

**İstatistik kaynağı.** Mevcut Transfermarkt veri setinde maç kayıtları 2012'den başlıyor; gol ve asist toplamları eski oyuncular için eksik kalıyordu. Kullanıcının yönlendirmesiyle başka bir ücretsiz kaynak arandı. `salimt/football-datasets` (Transfermarkt'tan türetilmiş, Kaggle'da CC0) sezon sezon maç, gol, asist ve kart veriyor; kapsamadığı oyuncular için Vikiveri'nin kulüp kayıtlarındaki maç ve gol sayıları kullanılıyor. Sonuç: 29.624 oyuncunun kariyer toplamı; cevap olabilen 1.889 oyuncunun 1.818'inde istatistik (%96), 1.392'sinde asist (%74). Piyasa değeri ve millî maç sayısı da uygulama veritabanına eklendi.

**Ortak oturum altyapısı.** Sunucudaki lobi, XOX'a bağlı olmaktan çıkarıldı: her mod bir oda üreticisi veriyor, lobi eşleştirme, arkadaş odası, kopma, hükmen bitiş ve maç kaydını mod ne olursa olsun aynı kurallarla yürütüyor. Maç kaydına mod sütunu eklendi. XOX'un mesajları ve testleri değişmeden geçti.

**Kart Düellosu.** Kural motoru (`packages/game-core`), sunucu odası, bot ve uygulama ekranları yazıldı:

- Kart seçme ekranı: konsept başlığı ve sayaç, 7 kart yuvası, konsepte göre süzülen arama (arama penceresi 7 kart dolana kadar açık kalıyor), "Rastgele tamamla" ve "Hazırım".
- Tur ekranı: skor tablosu ve sayaç, soru levhası, ortada iki kart yeri (rakibin oynadığı kart kapalı görünür), altta el; kart seçilince öne çıkar, "Bu kartı oyna" ile gönderilir.
- Açılış: iki kart çevrilir, değerler ve "+1" belirir, kaybeden kart soluklaşır, "Tur senin / Tur rakibin / Tur berabere" yazısı ve sesler.
- Sonuç: XOX ile aynı sonuç ekranı.

Doğrulama: çalışan geliştirme sunucusunda betikle bota karşı tam maç (7 tur, 82 saniye); emülatörde bota karşı tam maç (kart seçimi, aramayla 5 kart, rastgele tamamlama, 7 tur, sonuç ekranı); betikle kurulan arkadaş odasına emülatörden kodla katılma ve maçtan ayrılınca rakibin hükmen kazanması.

Emülatörde bulunan ve düzeltilen iki sorun: kartlar açıkken sayaç kırmızı "0" gösteriyordu; el bir sıraya inince yukarı kayıyordu (artık ekranın altına sabit).

Veriyle ilgili gözlemler:

- Vikiveri'den gelen sayılar yalnızca lig maçlarını kapsıyor; birinci kaynaktan gelen oyuncularla aynı soruda karşılaşınca fark doğuyor. Bilinirliği 45 ve üzeri oyuncuların %20'si Vikiveri kaynaklı (Hagi, Sneijder, Sergen Yalçın gibi).
- "Eksik kariyer" işareti güvenilir çıkmadı; düelloda kullanılmıyor.
- Teknik direktör ve başkan olarak tanınan bazı adlar (Süleyman Seba gibi) oyuncu kaydıyla havuzda; oyuncu kariyerleri olduğu için çıkarılmadı.

### Kadro Kur

Kural motoru, sunucu odası, bot ve uygulama ekranı yazıldı. Ekran: skor tablosu (toplam asist) ve sayaç, turun kulübü, iki tarafın kadrosu yan yana saha dizilişiyle (forvet üstte, kaleci altta), "Futbolcu seç" ile açılan arama. Seçilen futbolcu görseli, soyadı ve asist sayısıyla yuvaya oturuyor; rakibin seçimi anında görünüyor.

Ortak altyapıda değişenler: oturum mesajları birden fazla mod taşıyacak biçimde genelleştirildi (`session` ve `view` mesajlarında mod alanı); arama penceresi konsept ya da kulüp ve mevki süzgeci alabiliyor; ana ekrandaki oyun seçimi yana kayan bir sıraya dönüştü.

Doğrulama: gerçek veritabanıyla sunucu testinde bota karşı tam maç; emülatörde bota karşı tam maç (Manchester City turunda De Bruyne 261, Barcelona turunda Messi 368 asist; iki tur süre dolmasıyla boş geçti; sonuç 629–517).

Emülatörde bulunan ve düzeltilen sorunlar: dört basamaklı skorlar rakibin adını sığmaz hâle getiriyordu (Kadro Kur'da skor tablosu küçük rakam kullanıyor); "Kevin De Bruyne" yuvada "Bruyne" görünüyordu (soyadı ekleriyle gösteriliyor: "De Bruyne", "van der Sar").

Görsel bulgusu: Messi'nin kartındaki çizim kaynak fotoğraftaki yüzü yeterince korumuyor (kaynak kırpma doğru; çizime dönüştürme yüzü değiştiriyor). Bu, dönüştürme gücünün bütün görsellerde yarattığı genel bir risk; tanınmış oyuncuların görselleri elle gözden geçirilmeli, gerekirse kimliği koruyan bir yöntem denenmeli.

### Hangisi Yüksek ve Zincir

İki mod daha kural motoru, sunucu odası, bot ve uygulama ekranıyla eklendi; ana ekrandaki oyun sırası beşe çıktı.

- **Hangisi Yüksek.** Belgedeki "doğruysa devam eder" kuralı tek oyuncunun maçı tutabilmesine yol açacağı için eller sınırlandı: her oyuncuya 3 el, bir elde en çok 5 doğru. Ekran: soru levhası, seri göstergesi, iki büyük kart; cevaptan sonra değerler kartların altında açılıyor, doğru kart parlıyor, diğeri soluklaşıyor.
- **Zincir.** Ekran: kural levhası, geçmiş halkaların yatay şeridi (aralarında bağlayan kulüp), büyük "son halka" kartı ve "Bağlantı: Fenerbahçe" satırı. Arama penceresi açık; doğruluk sunucuda denetleniyor.

Doğrulama: ikisi için de gerçek veritabanıyla sunucu testinde bota karşı tam maç ve emülatörde bota karşı maç (Hangisi Yüksek'te soru, açılış, süre dolması, rakip sırası; Zincir'de Alpay Özalan → Rüştü Reçber → Talisca, Fenerbahçe bağlantılarıyla, sonuç ekranına kadar). Zincirin tur sırası betikle ayrıca doğrulandı.

Bulunan ve düzeltilen sorunlar:

- Zincir botu pes ederken süreyi dolduruyordu; insan oyuncu 20 saniye boşuna bekliyordu. Bot artık yanlış bir ad söyleyerek pes ediyor.
- Kadro Kur, Hangisi Yüksek ve Zincir'de maç açılışındaki ilk görünümde kalan süre 0 geliyordu; ilk süre artık selamlamada doğru gidiyor.
- Yeni bir görünüm geldiğinde sayaç bir an bir saniye fazla gösterebiliyordu; uygulama saatini görünüm gelince tazeliyor.
- Hangisi Yüksek'te cevap açılırken etiket bir sonraki eli gösteriyordu; artık cevaplanan eli ve o elin serisini gösteriyor. Kartlardaki X/O filigranı bu modda kaldırıldı.

Geliştirme ortamına özgü bir gözlem: dosya değiştirince uygulama sıcak yenilenirken bazen ikinci bir bağlantı açıyor ve ekran "Başka bir cihazda oynuyorsun" hatasına düşüyor. Yayın sürümünde sıcak yenileme olmadığı için kullanıcıyı etkilemez; yine de bağlantının bir kez kurulmasını garanti etmek üzere izlenecek.

### En Az Bilinen

Kural motoru, sunucu odası, bot ve uygulama ekranı eklendi. Ekran: ölçüt levhası (bayraklı ve büyük harf kuralına uygun "CHELSEA FC × LIVERPOOL FC"), beş turun sonuç noktaları, gizli kalan kendi cevabın, açılışta iki cevap yan yana (doğru/yanlış ve bilinirlik çubuğu).

Doğrulama: gerçek ızgaralarla sunucu testinde bota karşı tam maç (her turda en az bilinen doğru cevap); emülatörde bota karşı tam maç (Chelsea × Liverpool turunda Sturridge, bilinirlik 50, botun 73 bilinirlikli cevabına karşı turu aldı; sonuç ekranına kadar).

Düzeltilen sorun: bot bilemediği turlarda hiç cevap vermiyor, insan oyuncu 30 saniye bekliyordu; artık akla yatkın yanlış bir cevap veriyor.

### Açık Artırma

Kural motoru, sunucu odası, bot ve uygulama ekranı eklendi. Ekran: ölçüt levhası, büyük teklif sayısı (kimin teklifi olduğu), artır/azalt düğmeleri, "N isim sayarım" ve "Say bakalım"; ispatta "2/5 doğru isim" ilerlemesi ve yazılan isimlerin listesi.

Doğrulama: gerçek ızgaralarla sunucu testinde bota karşı tam maç; emülatörde bota karşı tam maç (AS Monaco × Fransa turunda bot "Say bakalım" dedi; sonuç ekranına kadar).

Düzeltilen sorunlar: bot bildiğinden fazla teklif verince ispatta isimleri bitiyor ve süre dolana kadar bekliyordu, artık hemen pes ediyor; kendi teklifinde "SEN SÖYLEDİ" yazıyordu, artık "SENİN TEKLİFİN".

### İlk 10

Kural motoru, sunucu odası, bot ve uygulama ekranı eklendi. Ekran: liste başlığı ("KARİYERİNDE EN ÇOK GOL ATAN 10 HOLLANDA FUTBOLCUSU"), iki tarafın canları, sırası ve sahibinin rengiyle dolan 10 satırlık liste, son tahminin sonucu ("Robin van Persie: 7. sırada!").

Veri kararı: millî maç listeleri, kaynağın 2012 öncesi kariyerleri kapsamaması yüzünden yanıltıcı çıktığı için kullanılmadı (Türkiye listesinde Rüştü Reçber ve Hakan Şükür yoktu).

Doğrulama: gerçek veritabanıyla sunucu testinde bota karşı tam maç; emülatörde bota karşı maç (Hollanda listesinde Robin van Persie 274 golle 7. sırada bulundu).

Aynı oturumda düzeltilen bir sorun: durum satırlarında yabancı futbolcu adları Türkçe kuralla büyütülüyordu ("ROBİN VAN PERSİE"); İlk 10, Zincir ve Kadro Kur'da adlar artık yerli/yabancı ayrımına göre büyütülüyor.

### Kariyer Yolu ve dokuz modun tamamlanması

Veri: tam veritabanındaki tarihli kulüp kayıtları (`player_clubs.first_year`, `last_year`) uygulama veritabanına `player_club_years` tablosu olarak eklendi (120.989 kayıt). Kaynakta 15 kayıtta ayrılış yılı katılış yılından önce görünüyordu; bu kayıtlarda ayrılış yılı boş bırakılıyor. Tanınmış (bilinirliği 45 ve üzeri) 972 oyuncunun 937'sinde bütün kulüplerin katılış yılı biliniyor. Uygulama bu tabloyu kullanmadığı için veri sürümü değişmedi; tabloyu sunucu okuyor.

Kariyer Yolu: kural motoru, sunucu odası, bot ve uygulama ekranı eklendi. Ekran: "Kim bu futbolcu?" levhası ve şu anki puan, yıllarıyla açılan kulüp listesi, tur sonunda futbolcunun kartı. Emülatörde bota karşı denendi (FC Metz → AS Monaco ile başlayan 9 kulüplü bir kariyer; ardından Inter → Real Madrid). 9 kulüplü kariyerin ekranı neredeyse doldurduğu görülünce gizli futbolcular 3–8 kulüplü kariyerlerle sınırlandı.

Böylece planlanan dokuz modun hepsi online (bot ve arkadaş odası dahil) oynanır durumda. Bütün modlarda ortak olan karar: bot "bilemediği" durumda süreyi doldurmak yerine akla yatkın yanlış bir cevap veriyor; insan oyuncu boşuna beklemiyor.

### İlk geri bildirim düzeltmeleri

Kullanıcının dokuz modu denedikten sonraki listesi:

- **"Maç kurulamadı" hatası.** Sebep, geliştirme sırasında API sunucusunun durdurulmuş olmasıydı; sunucu yeniden açıldı ve betikle 9 mod × 3 zorluğun hepsinde maç kurulduğu doğrulandı. Hata ekranına "Tekrar dene" düğmesi eklendi; sunucuya ulaşılamıyor mesajı bağlantıyı kontrol etmeyi öneriyor.
- **Her modda bota karşı.** Protokole `play-bot` mesajı eklendi: sunucu sıraya sokmadan "Bot" adlı rakiple maçı hemen açar (maç kaydında tür `bot`). Ana ekranda "Bota karşı" kartı artık her modda var; XOX'ta eskisi gibi internetsiz oynanıyor.
- **İki kişilik mod kaldırıldı.** XOX'taki "İki kişi" (aynı telefonda sırayla) girişi ve ona ait metinler silindi; yerel maç yalnızca bota karşı.
- **Soru tekrarı.** Kart Düellosu'nda 14 kartın hepsinde bilinen ölçüt 7'den az olunca sorular baştan dönüyordu. Artık 7 soru hep farklı; eksik kalırsa en çok kartta bilinen ölçütler ekleniyor (değeri bilinmeyen kart o soruda kaybeder). Asist ve sarı kart verisi olmayan oyuncular çoğunlukla eski yıldızlar (Maradona, Hagi, Metin Oktay); onları havuzdan çıkarmak yerine bu yol seçildi. Hangisi Yüksek'te soru türleri sırayla dönüyor; yedisi sorulmadan biri tekrar gelmiyor, aynısı art arda gelmiyor. Diğer modlarda aynı maçta birebir tekrar yoktu (her tur farklı hücre, liste ya da futbolcu).
- **Oyun seçimi ortalanıyor.** Ana ekrandaki yatay listede seçilen oyun ekranın ortasına kayıyor (kenardakiler için mümkün olduğu kadar).
- **Kart seçerken seçilenler görünüyor.** Kart Düellosu'nun arama penceresinde alttaki "Tamam (x/7)" yazısının üstünde seçilen kartlar ve boş yerler küçük kartlar olarak duruyor; düğme yalnızca "Tamam".
- **Arama sonuçlarında bayrak yok.** Uyruğu bilmek bazı modlarda (XOX'ta ülke başlığı, En Az Bilinen, Açık Artırma) cevabı ele veriyordu; arama satırında artık yalnızca mevki, ad ve doğum yılı var.
- **Metin dili.** Kendi adımızın "Sen" olarak üçüncü şahıs kalıplarına girdiği yerler düzeltildi: Açık Artırma'da "Sen saydı" yerine "Saydın!" / "Sayamadın", rakip için "Rakip saydı"; son teklif "Senin teklifin" / "Rakibin teklifi"; XOX'ta "Sıra: Sen" yerine "Sıra sende" / "Sıra rakipte". Sonuç alt satırları ("Üç turu ilk alan kazandı" gibi) ve bazı mod açıklamaları daha anlaşılır yazıldı.

Doğrulama: 152 sunucu ve 88 uygulama testi; betikle 27 bot maçının hemen kurulması; emülatörde ana ekran (ortalama, her modda Bota karşı kartı), düelloda bota karşı maçın beklemeden açılması, bayraksız arama satırı ve kart tepsisi, XOX'ta "Sıra sende". Emülatör bu oturumda birkaç kez kendiliğinden kapandı; tepsinin dolu hâli ve Açık Artırma'nın yeni metinleri ekranda görülemedi.

### Puan, seviye, gol ve geçmiş ekranı

Kullanıcının isteği: rekabet hissi için her oyuncunun puanı, puana yakın rakiple eşleşme, puandan seviye, her gün girişte ödül, ayrıntılı geçmiş ve istatistik ekranı, maçtan çıkarken uyarı. İş ortasında mekanizma netleşti: puanın yanında ayrı bir para birimi olarak **gol** olacak; günlük ödül ve galibiyet gol verir, ileride satın alma ve ödüllü reklamla da gol kazanılacak. Kararlar (seçenekli sorularla):

- Her oyunun ayrı puanı ve bir toplam puan; seviye toplam puandan.
- Yalnızca online sıra maçları puanlı (gizli bot dahil); "Bota karşı" ve arkadaş odası puansız.
- Yeni hesaba 15 gol; günlük ödül 1'den 5'e artan seri; puanlı galibiyet 1 gol.

Sunucu: Elo biçiminde puan değişimi (zorluk kazancı artırır, puan sıfırın altına inmez), oyun başına puan tablosu, gol cüzdanı ve kayıt defteri (aynı maç ya da gün için ikinci kez gol yazılamaz), günlük seri, puana yakın rakip seçen ve bekledikçe aralığı genişleyen eşleştirme, `GET /progress`, `POST /daily`, `GET /wallet`, süzülüp sayfalanan `GET /matches`. Maç bitince her oyuncuya kendi puan değişimi, yeni seviyesi ve kazandığı gol gider.

Uygulama: ana ekranda seviye, toplam puan ve gol rozeti, seçili oyundaki puan, günde bir kez günlük ödül penceresi; maç sonunda puan değişimi, gol ve seviye atlama; geçmiş ve istatistik ekranı; süren maçtan çıkarken (çık düğmesi ya da Android geri tuşu) "Maçı terk edersen mağlup sayılırsın" onayı. Puanlı maçta uyarıya "bu oyundaki puanın düşer" eklenir.

Doğrulama: 168 sunucu ve 90 uygulama testi; geliştirme sunucusunda yeni hesapla günlük ödül ve cüzdan; emülatörde günlük ödül penceresi, ana ekran rozeti, XOX'ta ve puanlı düelloda çıkış onayı (Android geri tuşu dahil), puanlı düellonun sonuç ekranı ("0 PUAN", "Bu oyundaki puanın: 0"), geçmiş ekranının tüm bölümleri. Galibiyette görünen gol rozeti ve seviye atlama damgası emülatörde görülmedi; sunucu testleri kapsıyor.

Bu sırada yaşanan bir sorun: geliştirme sunucusu dosya değişince kendini yeniden başlattığı için yeni veritabanı geçişinin yarım bir ara hâlini yerel geliştirme veritabanına uyguladı. Geçiş henüz gönderilmemişti; yerel veritabanının yedeği alınıp yalnızca o adım geri alındı ve tam hâli yeniden uygulandı.

### Gol kararları ve jokerler

Kullanıcıya seçenekli sorularla soruldu ve karara bağlandı: gol yalnızca maç içi jokerde harcanır; misafir hesap gol satın alamaz, önce hesap açar; ödüllü reklam başına 2 gol, günde en çok 5; paket fiyatları mağaza hazırlığına kaldı. Jokerler moda özel; joker 3 gol, maçta en çok 2, puanlı maçlarda da geçerli. Önerilen dokuz modluk joker listesi onaylandı (liste [oyun-modlari.md](oyun-modlari.md) belgesinde).

Sunucu: protokolde joker tipleri ve `joker` mesajları; lobide sıra, bakiye ve iki joker sınırı denetimi; gol ancak oda jokeri uyguladıktan sonra düşer; dokuz odanın her birinde iki joker (süre uzatma, can, pas, kart değişimi ve gizli bilgiler). Kariyer Yolu için futbolcunun uyruk, mevki ve doğum yılını veren ortak bir sorgu eklendi.

Uygulama: her online maçta skorun altında joker çubuğu (XOX'ta arama penceresinde, Kart Düellosu'nda elin altında); açılan bilgi yerel veritabanından adlarla metne çevrilir (ipucunda yalnızca baş harfler) ve o tur boyunca görünür; rakibin jokeri ayrı satırda; Kadro Kur'da "Asistleri gör" sonrası arama sonuçlarında asist sayıları.

Doğrulama: 180 sunucu ve 92 uygulama testi; emülatörde puanlı Kariyer Yolu maçında "Uyruk: İngiltere" ve "Mevki: Forvet · 2000 doğumlu" (hak 0'a indi, gol 16'dan 10'a düştü), puanlı XOX maçında arama penceresinde "+15 saniye eklendi" ve "İpucu: L. P. · 1994". Emülatörde açılan bilginin bir sonraki futbolcuda da kalacağı görüldü; bilgi o tur ya da soruya bağlandı.

### Lider tablosu ve günün bulmacası

Seçenekli sorularla verilen kararlar: lider tablosu haftalık ve tüm zamanlar; bulmacada 9 hak ve nadirlik puanı; bitirene 2 gol, 9/9 yapana +3 gol, günün sıralaması ayrı.

Sunucu: `GET /leaderboard`, `GET /puzzle`, `POST /puzzle/guess`, `GET /puzzle/ranking`; bulmaca tabloları (`puzzle_plays`, `puzzle_answers`); gün ve hafta sınırları saat dilimine göre. Puan formülü ilk çözeni cezalandırmayacak biçimde seçildi: hücreyi tek başına dolduran 100 alır. Emülatörde bakarken görülen bir hata düzeltildi: bulmacayı yalnızca açmak "oynadı" kaydı açıyordu ve ana ekrandan bakan herkes sıralamaya 0 puanla giriyordu; kayıt artık ilk tahminde açılıyor.

Uygulama: ana ekranda bulmaca ve lider tablosu kutucukları; lider tablosu ekranı (dönem, genel ve oyun seçimi, ilk üç için madalya renkleri, kendi sıran); bulmaca ekranı (XOX tahtası, dolu kartta aynı cevabı verenlerin oranı, hak noktaları, bitiş özeti, gol ödülü, paylaşma, günün sıralaması). Arama penceresi artık saatsiz de açılabiliyor.

Doğrulama: 189 sunucu ve 93 uygulama testi; geliştirme sunucusunda gerçek veriyle uçlar; emülatörde ana ekran kutucukları, bulmacada Bayern Münih × Real Madrid için Toni Kroos ("%100", 100 puan), hakların bitmesiyle bitiş özeti ("+2 gol kazandın"), günün sıralaması ve haftalık lider tablosu.

### Uçtan uca kullanıcı testi

Yeni bir hesapla (test_kaan) emülatörde bütün uygulama kullanıcı gözüyle denendi: tanıtım, karşılama, kayıt ve giriş, günlük ödül, dokuz modun bota karşı maçı, puanlı online maç, betikle bağlanan ikinci oyuncuyla arkadaş odası, geçmiş, lider tablosu, günün bulmacası (bitiş ve paylaşma dahil), misafirin aynı hesaba dönmesi, sunucu kapalıyken maç kurma ve "Tekrar dene". 25 bulgu not edildi; uygulama içinde çözülebilenler düzeltildi:

- **Kesilen eğik yazılar.** Android, eğik başlık yazı tipini içeriğe göre genişleyen kutularda dar ölçüyor; son kelime görünmeyen ikinci satıra düşüyordu ("SV 1" yerine "SV", "İLK 10" yerine "İLK", "42 – 7" yerine "42 –"). `ThemedText` bu yazı tipinde boşluk içeren metnin sonuna bir boşluk ekleyerek pay bırakıyor.
- **Oyuncu hep solda.** Oyuncu O olduğunda skor tablosunda sağda duruyor, sonuç ekranı "2 – 1 KAYBETTİN" gibi rakibin skoruyla başlıyordu. Bütün modlarda oyuncunun paneli, kartı, kadrosu, cevabı ve canları solda; sonuç skoru oyuncunun skoruyla başlıyor (geçmiş ekranıyla aynı).
- **Puansız maç notu.** Bota karşı ve arkadaş maçlarının sonucunda "Puansız maç · Puan ve gol yalnızca Online maç eşleşmelerinde kazanılır" yazıyor.
- **Açık Artırma.** İspatta her doğru isimden sonra arama penceresi kapanıyordu; artık ispat boyunca açık kalıyor ve doğru/yanlış isimler pencerenin altında da görünüyor. Kurala süre dolunca "Say bakalım" denmiş sayıldığı eklendi.
- **İlk 10.** Joker çubuğu eklenince durum satırı (isabet, ıska, sıra) listenin altında sıkışıp görünmez olmuştu; liste artık küçülüp kaydırılıyor, uzun kulüp adlı başlık üç satıra sığıyor.
- **Günlük ödül.** Ödül yalnızca cihazın günü değişince ve ana ekran odaklanınca isteniyordu; uygulama arka plandan dönünce ya da aynı oturumda hesap değişince hiç istenmiyordu. Ana ekran her görünüşünde ve uygulama öne geldiğinde sunucuya soruyor; sunucu günde bir kez veriyor.
- **Sunucuya ulaşılamayınca.** "Bağlanıyor" ekranı bir dakikadan uzun bekliyordu. Hiç bağlanılamamışsa iki kısa denemeden sonra vazgeçiliyor; 8 saniyede hazır olmayan bağlantı kopmuş sayılıyor.
- **Arkadaş odası.** Maç sonunda "Ana sayfa" arkadaş ekranına dönüyordu, artık ana ekrana gidiyor. Oda kodu ekranında "Kodu paylaş" düğmesi ve odanın oyunu var.
- **Arama penceresi.** Giriş alanına açılışta güvenilir biçimde odaklanıyor, seçimden sonra odak kalıyor; pencere süre dolup kapanınca klavye ekranda kalmıyor.
- **Küçükler.** XOX'ta botun doğru cevabı yeşil "DOĞRU!" yerine altın "RAKİP BİLDİ"; giriş ve kayıt formlarında yazmaya başlayınca eski hata kayboluyor; "Şifre aşağıdaki kurallara uymuyor" yerine "Şifre kurallara uymuyor" (kurallar üstte); hesap ekranında "Henüz maç yok"; gol 3'ün altına inince joker çubuğunun altında "Joker 3 gol, sende 2 gol var".

Karar bekleyen üç konu seçenekli soruldu. Tanıtım yenilendi: üç sayfa artık dokuz oyunu, puan, seviye ve lider tablosunu, gol ve jokerleri anlatıyor; karşılamadaki XOX kuralı yerine genel bir cümle var; ilk günlük ödül penceresinde "Hoş geldin hediyesi: +15 gol" ve golün joker için harcandığı yazıyor (sunucu, hesabın ilk günlük ödülünde `welcomeGoals` alanını gönderiyor). Yüzü başka birine dönen çizimler (Arda Güler, Arthur) şimdilik kalıyor. Kart Düellosu'nda iki elde aynı futbolcunun olabilmesi bilinçli olarak kalıyor (karşılaşırlarsa tur berabere).

Doğrulama: 189 sunucu ve 97 uygulama testi; düzeltmeler emülatörde tek tek denendi (İlk 10'da "LIONEL MESSI LİSTEDE YOK" satırı, Açık Artırma'da açık kalan pencere ve üstü çizili isimler, arkadaş maçından ana ekrana dönüş, ikinci günün +2 gol penceresi, joker uyarısı).

### Gizli güç puanı

Kullanıcı başlangıç puanını 1000 yapmayı önerdi. Sıfırdan başlayıp eksiye inememek puanı bozuyordu: sıfırdaki oyuncu kaybedince bir şey kaybetmiyor ama rakibi kazanıyordu (sisteme sürekli puan giriyordu), kayıp oyuncunun puanıyla sınırlıydı ve yeni oyuncuların hepsi sıfırda toplandığı için eşleştirme dipte işlemiyordu. Tek sayıyı 1000'den başlatmak ise herkesi 13. seviyeden başlatır ve ilk mağlubiyetlerde seviye düşürürdü. Seçenekli soruyla iki ayrı sayıya karar verildi: gizli güç puanı (her oyunda 1000'den, klasik Elo, eşleştirme ve gizli bot buna göre) ve görünen puan (0'dan; galibiyet rakibin gücüne göre, eşit güçte +25; mağlubiyet −10; ulaşılan seviye hiç düşmez).

Sunucu: `ratings` tablosuna `rating` sütunu (geçiş 6, mevcut kayıtlar 1000); `ratingChange`, `pointsChange` ve seviye eşiğini koruyan `keepLevel`; lobi ve koltuklar puan yerine güç puanı taşıyor. Tanıtımın puan sayfasına seviyenin düşmediği eklendi.

Doğrulama: 192 sunucu testi (eşit güçte ±20 güç ve +25/−10 puan, güçsüzün beraberlikte kazanması, seviye eşiğinde kaybın kesilmesi, herkesin 1000 ile başlaması, güce göre eşleştirme); yerel veritabanında geçiş uygulandı.

### Oyun dengesi

Her mod ve zorlukta 100'er bot–bot maçı oynatan bir ölçüm betiği yazıldı (sanal saatle, gerçek veritabanıyla; depoya girmedi). Bulgular: hiçbir modda başlayan tarafın anlamlı avantajı yok; En Az Bilinen'de maçların %16–30'u, XOX kolayda %18'i, Kart Düellosu'nda %11–17'si berabere; maçlar çoğunlukla 1–2,5 dakika, Zincir zorda ortalama 3,5 dakika. Koddan görülenler: bot seviyesi bütün oyunlardan ve arkadaş maçlarından karışık son beş maça bakıyordu; online sıra 9 oyun × 3 zorluk = 27 parçaya bölünüyordu; bazı süreler telefonda isim yazmaya dardı.

Seçenekli sorularla verilen kararlar ve yapılanlar:

- **Bot seviyesi.** Hedef, oyuncunun bota karşı kazanma oranı: Kolay %65, Orta %50, Zor %35, gizli botta %50. Seviye lobide, aynı oyundaki son beş bot maçına göre hedefin ±0,2 dışına çıkınca bir kademe kayıyor; odaya veriliyor ve maç kaydına yazılıyor (`bot_level`, geçiş 7). Ayarlar beta verisiyle bu hedeflere çekilecek.
- **Sıra.** Zorluk korunuyor; aynı zorlukta rakip yoksa 3 saniye sonra komşu zorlukla eşleşiliyor, sorular düşük olanın zorluğunda. Kolay ile Zor eşleşmiyor.
- **Süreler.** Zincir'in en kısa turu 8 → 12 sn; Açık Artırma ispatı 8 + 5/isim → 10 + 7/isim; Kariyer Yolu turu 15 → 20 sn. Bot–bot maç süreleri değişmedi (botlar süre dolmadan oynuyor); pay yalnızca insana.
- **En Az Bilinen.** Kullanıcının kararıyla şimdilik kaldırıldı. Kod ve testleri duruyor; protokolde `PAUSED_GAME_IDS`, sunucu bu modu kabul etmiyor, uygulama listelerde göstermiyor. Tanıtım ve karşılamadaki oyun sayısı listeden geliyor ("8 oyun").

Doğrulama: 197 sunucu, 66 kural motoru ve 97 uygulama testi (hedefe göre bot seviyesi, aynı oyunun bot maçları, kayıtta bot seviyesi, komşu zorlukla eşleşme, Kolay–Zor ayrımı, aynı zorluğun önceliği, kapalı mod). Emülatör kapalı olduğu için bu turdaki arayüz değişiklikleri (oyun listesi, "8 oyun") ekranda denenmedi.

### Yayın hazırlığı: ChallengeGoal

Uygulamanın adı **ChallengeGoal**, paket kimliği `com.challengegoal.app` oldu. Kullanıcı yayın adımlarını belge olarak değil sohbette adım adım istedi; hesap ve onay gerektiren işleri kendisi yaptı (Apple Developer, App Store Connect kaydı ve anahtarları, Google Cloud istemci kimlikleri, Firebase, Contabo sunucusu, alan adı). `challengegoal.com` bir satıcıda olduğu için `challengegoal.app` alındı.

Yapılanlar:

- **Kimlik ve ikon.** Uygulama adı, paket kimlikleri, karşılama ekranında marka adı; yarısı altın yarısı mavi top ve neon çizgiden oluşan ikon (`data/branding/icons.py` ile üretiliyor).
- **Derleme.** EAS projesi ve profilleri; ilk Android ve iOS derlemeleri başarıyla bitti (uygulama iOS için ilk kez derlendi).
- **Canlı sunucu.** Contabo'da güvenlik sıkılaştırması, Docker Compose, Caddy ile TLS, günlük yedek, 90 günlük günlük saklama; `api.challengegoal.app` çalışıyor, 1.232 görsel yüklendi. İstek sınırı gerçek adresi görsün diye sunucu vekile güveniyor (`TRUST_PROXY`).
- **Yasal sayfalar.** Gizlilik politikası ve KVKK metni, kullanım koşulları, hesap silme sayfası `challengegoal.app` üzerinde. Taslaktır; kullanıcının ve mümkünse bir hukukçunun onayını bekliyor.
- **Hesap silme.** Uygulamada ve sunucuda; rakip geçmişinde ad "Silinmiş oyuncu" oluyor.
- **Google ve Apple ile giriş.** Giriş ve kayıt ekranlarında; yeni hesap ilk girişte kullanıcı adını bir kez seçiyor (seçenekli soruyla karar verildi; e-postadan ad üretmek e-postanın bir kısmını gösteriyordu).
- **Bildirimler.** Kullanıcının isteğiyle plana eklendi; dört bildirimin dördü de seçildi (günün bulmacası, haftalık sonuç, seri hatırlatması, geri dönüş). Sunucuda zamanlayıcı ve Expo bildirim servisi, uygulamada izin, kayıt ve dokununca yönlendirme.

Kalanlar: şifre sıfırlama, ödüllü reklam, Apple jetonunun silmede iptali, mağaza sayfaları ve formlar. (Google'ın 12 kişilik 14 günlük kapalı test şartı bu uygulama için geçerli değil: Play hesabı şirket hesabı.)

Doğrulama: 208 sunucu ve 103 uygulama testi; canlı sunucuda sağlık ucu, misafir hesap açma, Google ucunun açık olduğu, görsellerin ve sayfaların sunulduğu denendi. Yeni özellikler telefonda henüz denenmedi (emülatör kapalı, deneme derlemesi sırada).

### Gol satın alma

Kullanıcı dört paketi seçti (30 gol ₺39,99; 100 gol ₺99,99; 250 gol ₺199,99; 600 gol ₺399,99), ilk alışa özel teşvik istemedi. Ürün kimlikleri `goals_cg_30`, `goals_cg_100`, `goals_cg_250`, `goals_cg_600`; App Store Connect'te taslak olarak açıldı.

- **Sunucu.** `POST /purchases` satın almayı mağazanın kendisine sorar (App Store Server API, Google Play Developer API), golü kayıt defterine bir kez yazar. Misafir satın alamaz. Aynı satın alma başka hesaba işlenmişse reddedilir, aynı hesaba ikinci kez gelirse gol eklemeden güncel bakiye döner.
- **Uygulama.** Ana ekrandaki gol sayacı artık mağazayı açıyor (seviye kısmı geçmişi açmaya devam ediyor). Mağaza ekranı fiyatları mağazadan alır, satın almayı sunucuya onaylatır, sonra işlemi kapatır. Sunucu golü yazmadan işlem kapatılmaz; yarım kalan satın alma mağaza her açıldığında yeniden denenir.
- **Anahtarlar.** Apple'ın uygulama içi satın alma anahtarı ve Google Play servis hesabı anahtarı sunucuda `/opt/challengegoal/secrets` altında; depoda değil.

Canlı anahtarlarla deneme iki şey gösterdi:

1. Apple'ın canlı ucu, uygulama henüz yayınlanmadığı için anahtarı 401 ile reddediyor; aynı anahtar sandbox ucunda kabul ediliyor. Doğrulayıcı 401'de duruyordu; mağaza incelemesi satın almayı sandbox'ta denediği için bu, incelemede satın almanın başarısız olması demekti. Artık 401'de de sandbox'a geçiyor; iki uç da reddederse "mağazaya ulaşılamıyor" dönüyor.
2. Google servis hesabı jeton alabiliyor ama Play, paket adını henüz tanımıyor ("No application was found"); ilk uygulama paketi (AAB) yüklenene kadar böyle kalacak.

İlk taslakta uygulama, sunucunun "geçersiz" dediği satın almayı da kapatıyordu. Sunucu yanılırsa oyuncu parasını ödeyip golünü alamayacağı için kaldırıldı: uygulama yalnızca gol yazıldığında ya da satın alma başka hesaba işlenmişse işlemi kapatır. Reddedilen her doğrulama sunucu günlüğüne yazılıyor.

Doğrulama: 219 sunucu ve 108 uygulama testi; canlı sunucuda satın alma ucu geçici bir hesapla iki mağaza için denendi (uydurma makbuz reddedildi, hesap silindi). Gerçek satın alma henüz denenmedi: Google'da ürünler açılmadı, Apple'da ürünler taslak.

### Ödüllü reklam: sunucu

Reklam ödülünü uygulama değil Google bildirir (AdMob'un sunucu taraflı doğrulaması): reklam bitince Google, `GET /ads/reward` adresini imzalı bir istekle çağırır. Sunucu imzayı Google'ın yayınladığı açık anahtarla doğrular, reklam biriminin bizimki olduğuna bakar, oyuncuya 2 gol yazar; günde en çok 5 reklam sayılır. Böylece uygulamayı kurcalayan biri kendine gol yazdıramaz.

Uygulama tarafı (reklamı gösterme, rıza penceresi, iOS izleme izni, mağaza ekranındaki "reklam izle" satırı) AdMob kimliklerini bekliyor; kullanıcı AdMob hesabını ve reklam birimlerini açıyor. Sunucuda reklam birimi tanımlanana kadar hiçbir istek gol yazmaz.

Doğrulama: 225 sunucu testi; canlı sunucuda uç, imzasız yoklamaya 200, sahte imzaya 400 dönüyor. Gerçek bir reklamla henüz denenmedi.

### Ödüllü reklam: uygulama ve AdMob

Kullanıcı var olan bir AdMob hesabında ChallengeGoal'ın Android ve iOS uygulamalarını ve birer ödüllü reklam birimini açtı, ikisine de sunucu doğrulama adresini yazdı. AdMob'un "URL'yi doğrula" isteği sunucu günlüğünde görüldü; Google'ın gerçek imzası bizim kodda doğrulandı.

- **Uygulama.** Mağaza ekranının üstünde "Reklam izle" satırı: reklam önceden yüklenir, izlenince uygulama sunucuya golün yazılıp yazılmadığını sorar (en çok 12 saniye), yazıldıysa bakiyeyi günceller. Misafir de izleyebilir. Reklam kütüphanesi olmayan derlemede (Expo Go) satır görünmez.
- **Rıza.** Reklam istenmeden önce Google'ın rıza akışı çalışır (Avrupa'da rıza penceresi; Türkiye'de pencere çıkmaz). Rıza seçeneği gereken oyuncuya hesap ekranında "Reklam tercihleri" bağlantısı görünür.
- **Site.** `app-ads.txt` `challengegoal.app` kökünde yayınlandı. Gizlilik politikasına bildirim anahtarı eklendi.
- **İzinler.** Ses kütüphanesi varsayılan olarak mikrofon, arka plan servisi ve iOS'ta arka plan sesi izinlerini ekliyordu; uygulama yalnızca kısa efekt çaldığı için hepsi kapatıldı. Şablondan gelen ekran üstü pencere ve depolama izinleri de çıkarıldı. Bunlar Google Play'de ek beyan ve inceleme sorusu demekti.

Kalanlar: Avrupa rıza mesajına ChallengeGoal uygulamalarının eklenmesi, iOS için IDFA açıklama mesajı (iOS derlemesine kadar bekliyor), gerçek cihazda reklamın ve golün yazılmasının denenmesi.

Doğrulama: 225 sunucu ve 113 uygulama testi; uygulama ayarının ürettiği Android izin listesi ve AdMob kimlikleri denetlendi. Reklamlı ilk derleme sırada; cihazda henüz denenmedi.

Reklamlı ilk iki derleme Gradle aşamasında düştü: `react-native-google-mobile-ads` 17.2.0'ın Android betiği `app.json`'u bulup içinde kendi kök anahtarını göremeyince tanımsız bir özelliğe erişiyor (betikte yanlış yazılmış bir değişken adı). Eklentiye `androidSdk: "classic"` verildi (betik o satırı atlıyor) ve aynı kimlikler `app.json` köküne `react-native-google-mobile-ads` anahtarıyla da yazıldı. Yerelde Android derleme ortamı olmadığı için düzeltme ancak Expo'daki yeni derlemeyle doğrulanacak.

Play Console tarafı sürüyor: kullanıcı uygulama içeriği formlarını (gizlilik, erişim, reklam, derecelendirme, hedef kitle, veri güvenliği, reklam kimliği) dolduruyor ve ilk mağazalı AAB'yi (sürüm kodu 2) dahili teste yüklüyor. Mağaza incelemecileri için `StoreReview` hesabı canlı sunucuda açıldı. `destek@challengegoal.app` için Cloudflare e-posta yönlendirmesi kuruldu; alan adının posta kayıtları yayında, deneme postasıyla teslimat henüz doğrulanmadı.

Play'de dört gol ürünü açıldı; Play'in API'sinden kimlikleri, etkin oldukları ve Türkiye fiyatları (₺39,99 · ₺99,99 · ₺199,99 · ₺399,99) doğrulandı. Play taban fiyatı vergi hariç aldığı için tutarlar KDV'siz girildi. Paket simgeleri, Play simgesi ve tanıtım görseli `data/branding/store_assets.py` ile üretiliyor.

Play imzası için yeni giriş istemcisi açılırken Google Cloud'da aynı adda iki proje olduğu ortaya çıktı: giriş istemcileri ilkinde, Firebase ve Play servis hesabı ikincisindeydi. Kullanıcı her şeyi Firebase projesinde (`challengegoal`) toplamayı seçti; eski istemciler silindi, giriş ekranı ayarı ve dört istemci (web, iOS, EAS imzalı Android, Play imzalı Android) yeniden açıldı, uygulamadaki ve sunucudaki kimlikler değiştirildi. Bu değişiklikten önceki derlemelerde Google ile giriş çalışmaz.

### Şifre sıfırlama

E-posta göndermek için Resend seçildi; kullanıcı hesabı açıp `challengegoal.app` alan adını doğruladı, anahtar sunucuda gizli dosya olarak duruyor. Gönderen adres `destek@challengegoal.app`.

- **Akış.** Giriş ekranındaki "Şifremi unuttum" bağlantısı e-postayı sorar; sunucu 6 haneli bir kod yollar. Oyuncu kodu ve yeni şifresini yazar, şifre değişir, oyuncu doğrudan giriş yapmış olur ve diğer cihazlardaki oturumları kapanır.
- **Korumalar.** Adres kayıtlı olsun olmasın cevap aynıdır (hesap var mı diye yoklanamaz); posta arka planda gönderilir ki cevap süresi de ele vermesin. Kod 15 dakika geçerli, en çok 5 yanlış deneme, dakikada bir ve günde en çok 5 kod.
- **Dil.** Posta, cihazın diline göre Türkçe ya da İngilizce yazılır.

Doğrulama: 232 sunucu ve 113 uygulama testi. Canlıda geçici bir hesapla `destek@challengegoal.app` adresine sıfırlama postası istendi; Resend isteği kabul etti, postanın kutuya düştüğünü kullanıcı teyit edecek. Ekran cihazda henüz görülmedi.

### İlk cihaz denemesi ve site

Kullanıcı reklamlı sürümü (sürüm kodu 4) telefonda denedi; mağaza ekranı ilk kez gerçek cihazda görüldü. İki sorun çıktı:

- **Fiyatlar boş, satın alma başarısız.** Play ürünleri fiyatsız geliyordu ve satın alma isteği sunucuya hiç ulaşmadı. İki olası neden: ürünlerin Play'de henüz yayılmamış olması ya da fiyatın Play'in yeni "satın alma seçeneği" alanında gelmesi. Uygulama artık fiyatı ve satın alma anahtarını bu seçenekten de okuyor; fiyat yoksa satır kapalı kalıyor ve Play'in bildirdiği durum ekrana yazılıyor. Hangi nedenin doğru olduğu sonraki denemede anlaşılacak.
- **Reklam gelmiyor.** Uygulama sunucuya ulaşıyor; takılan yer Google'ın rıza ya da reklam tarafı. Olası nedenler AdMob'da uygulamaların rıza mesajına eklenmemiş olması ve yeni birime reklam gelmemesi (test cihazı tanımlı değilse). Reklam ya da satın alma başarısız olunca artık hata kodu ekranda görünüyor; ilk denemede kod görünmediği için neden kesinleştirilemedi.

Kullanıcı sitenin çok kötü göründüğünü söyledi. `challengegoal.app` oyunun renkleri ve yazı tipleriyle baştan yazıldı: örnek XOX ızgaralı giriş, sekiz oyunun kartları, özellikler, sık sorulanlar, iletişim; İngilizce sayfa (`/en`); yasal sayfalar aynı görünüme alındı. Yazı tipleri ve görseller sitenin içinden sunuluyor (dış kaynak yok). Masaüstü ve telefon genişliğinde tarayıcıda çizdirilip bakıldı. `deploy` klasöründeki satır sonu kuralı görsel ve yazı tipi dosyalarını depoda bozuyordu; ikili dosya olarak işaretlendi.

### Yönetim paneli

Kullanıcı anlık oyuncu sayısını ve uygulama istatistiklerini görebileceği bir panel istedi. Dış bir analiz servisi yerine sunucunun içine küçük bir panel konuldu: veriler zaten kendi veritabanımızda, canlı maç bilgisi sunucunun belleğinde. Adres `https://api.challengegoal.app/admin`; yalnızca kullanıcıda duran anahtarla açılıyor. Ayrıntı teknik mimaride "Yönetim paneli" bölümünde.

Doğrulama: 240 sunucu testi; canlıda sayfa açılıyor, anahtarsız istek reddediliyor, anahtarla gelen sayılar (9 hesap, 3 maç, 6 bildirim cihazı) veritabanıyla uyumlu; sayfa bu veriyle tarayıcıda çizdirilip bakıldı.

### İkinci cihaz denemesi ve kullanıcı istekleri

Sürüm kodu 8 telefonda denendi:

- **Satın alma çalıştı.** Deneme satın alması ("Test kartı, her zaman onaylanır") Play'de onaylandı; sunucu Play'e sorup doğruladı ve 30 golü yazdı. Play ürünü fiyatsız döndürdüğü için sorunun kaynağı, fiyatın ve satın alma anahtarının Play'in satın alma seçeneğinde gelmesiydi; ürünlerin yayılma gecikmesi de etkili olmuş olabilir, ikisi ayrıştırılamadı.
- **Reklam `no-fill` dönüyor.** Rıza adımı geçiyor, istek Google'a ulaşıyor ama reklam gelmiyor. AdMob, uygulama bir mağazada yayınlanıp bağlanana ve incelenene kadar gerçek reklam gönderimini sınırlıyor. Golün reklamdan sonra yazılması ancak test cihazına gelen deneme reklamıyla sınanabilecek; henüz sınanmadı.

Kullanıcının istekleri:

- **Bağlantı ve görsel uyarısı.** Rakip bir uygulamadaki açılış notunu örnek gösterdi. Bizde kulüp logosu olmadığı için logo cümlesi alınmadı; "hiçbir kulüp, lig, federasyon ya da futbolcuyla bağlantılı değildir" ve "futbolcu görselleri yapay zekâ ile üretilmiş çizimlerdir, gerçek fotoğraf değildir" cümleleri tanıtım, karşılama ve rakip arama ekranlarına, görsel kaynakları ekranına, kullanım koşullarına ve siteye eklendi.
- **İnternet uyarısı.** Cihazın bağlantısı kesilince bütün ekranların üstünde kırmızı bir şerit çıkıyor (`expo-network`); maçtaysa 30 saniye kuralını da söylüyor.
- **Klavye.** Futbolcu arama penceresi açılınca klavye kendiliğinden gelmiyordu. Android'de pencere hazır olmadan odaklanan alan klavyeyi açmıyor, sonraki odaklama da "zaten odaklı" diye yok sayılıyordu; alan artık pencere açıldıktan sonra odaklanıyor, klavye gelmediyse bir kez daha deneniyor.
- **Yönetim paneli** ve **şirket hesabı** ayrı başlıklarda.

Bu üç değişiklik cihazda henüz denenmedi; sürüm kodu 9 derlemesiyle gelecek.

### Görsel verisini büyütme araştırması (8 Ekim 2026)

Kullanıcı portrelerin çoğunu kötü ve yetersiz buldu, kulüp arması da istedi ve rakip bir uygulamanın (Tactico) oynanış videosunu örnek gösterdi. Videodan çıkanlar: rakibin armaları gerçek logo değil, tek kalkan kalıbına kulüp renkleri, basit bir desen ve kısaltma konarak üretilmiş; portreleri hep aynı kalıpta (yalnızca baş, düz zemin); az bilinen oyuncuların da görseli var; yenilince geri sayımla "puanı koru" düğmesi çıkıp ödüllü reklamla kaybedilen puanı geri veriyor.

Ölçümler (`data/build/football.sqlite` ve Wikimedia uçları):

| Ölçüm | Sonuç |
|---|---|
| Veritabanındaki futbolcu | 72.435 |
| Wikidata'da ana fotoğrafı (Commons) olan | 22.553 (%31) |
| Şu anki hedef (bilinirlik 32+) | 1.889 oyuncu; 1.665'inin fotoğrafı var, 1.232 portre üretildi |
| Bilinirlik 25+ | 4.661 oyuncu, 4.203'ünün fotoğrafı var |
| Bilinirlik 20+ | 13.165 oyuncu, 10.783'ünün fotoğrafı var |
| Lisans eleği | 1.665 fotoğrafın 18'i serbest değil |
| Yüz eleği (1.647 fotoğraf) | 1.169 uygun; 242 "dar kadraj", 119 yüz yok, 68 profilden, 49 kalabalık |
| Ana fotoğrafı olmayanlarda başka Commons dosyası | 120 kişilik örneklemde 5 (%4) |
| Kulüp renkleri, Wikidata "resmî renk" | 219 kulübün 122'sinde; adlar doğru, renk kodları genel (sarı = FFFF00), desen yok |
| Kulüp renkleri, Wikipedia forma şablonu | 177 kulüpte gövde rengi var ama çoğu sezonluk desen görselinin altındaki zemin; güvenilir değil |

Sonuçlar:

- Portre sayısını sınırlayan fotoğraf yokluğu değil, hedef eşiği. Aynı serbest lisanslı kaynakla eşik düşürülerek portre sayısı birkaç katına çıkarılabilir.
- "Dar kadraj" yüzünden elenen fotoğraflar, rakipteki gibi yalnızca başı alan kesimle kullanılabilir hâle gelir.
- Ana fotoğrafı olmayan oyuncular için Commons'ta başka dosya aramak verimsiz; onlara portre yerine çizim avatar gerekir.
- Arma renkleri için otomatik kaynaklar yetersiz; 219 kulüp elle derlenip denetlenecek kadar az.
- Telifli fotoğraf kaynaklarından (ör. Transfermarkt, ajans fotoğrafları) üretim yapılmayacak.

### Armalar, puan koruma ve yeni portre tarzı

- **Armalar.** 219 kulübün renk, desen ve kısaltma tablosu elle derlendi; armalar kalkan kalıbından üretilip XOX başlıklarına, Kariyer Yolu, Zincir ve Kadro Kur ekranlarına kondu. Bütün armalar tarayıcıda tek sayfada çizdirilip gözden geçirildi. Uygulamadaki Skia çizimi cihazda henüz görülmedi.
- **Puan koruma.** Kullanıcı sınırsız olmasını seçti. Sunucu tarafı canlıda; uygulama tarafı sonraki derlemede. Reklam `no-fill` döndüğü için düğme ancak deneme reklamı gelirse görünür; uçtan uca denenmedi.
- **Portreler.** 15 tanınmış oyuncuyla deneme yapıldı: yalnızca baş, fotoğrafa yakın boyama. Eski tarzda tanınmayan Ronaldo, Messi ve Arda Güler'in yanında yeni tarzda benzerlik belirgin biçimde arttı; kullanıcı beğendi ve "aslına yakın" tarzı, bilinirlik 20+ kapsamını seçti. Hız görsel başına 3,7 saniye. Provada çıkan sorunlar (omuzların ve yakaların kadraja girmesi, kopuk el) baş sınırı daraltılarak ve kopuk parçalar atılarak giderildi; başı öne eğik pozlarda yaka kalıntısı ve arkada başka biri olan fotoğraflarda ikinci baş hâlâ çıkabiliyor. Bulanık kaynaklar eleniyor (ilk 24 oyuncuda 1). Toplu üretim 8 Ekim 21.52'de başlatıldı; eski tarzdaki 1.232 görsel `data/build/portraits-comic` altına alındı. Üretim bitince `export` ayrıca çalıştırılacak: veri sürümünü değiştirdiği için uygulama derlemesiyle birlikte yapılmalı.
- **Google ile giriş.** Yeni kimliklerle derlenen sürümde "giriş tamamlanamadı" çıktı. Sunucuya istek gelmediği için hata cihazda, Google'ın penceresinde; en olası neden Play imzasıyla eşleşen Android istemcisinin eksik ya da yanlış olması. Kullanıcı Google Cloud'da denetleyecek; sonraki derleme hata kodunu gösterecek.
- **Derleme kuralı.** Kullanıcı, onayı olmadan Expo'ya derleme gönderilmemesini istedi; kuyruktaki derleme iptal edildi.

### Üçüncü cihaz denemesi, kart yerleşimi ve mağaza metinleri

- **Google ile giriş.** Sorun Google Cloud'daki istemci ayarındaymış; kullanıcı düzeltti. Canlı veritabanında Google ile açılmış 3 hesap var.
- **Ödüllü reklam.** Telefon AdMob'da deneme cihazı olarak eklenince reklam geldi; sunucu bildirimi doğrulayıp 2 golü yazdı. Uygulama mağazada yayımlanana kadar gerçek reklam gelmeyecek (`no-fill`).
- **Armalar.** Kullanıcı tarayıcı önizlemesindeki 219 armayı onayladı.
- **Kart yerleşimi.** Yeni portreler yalnızca baş olduğu için eski "üst gövde, kartın altına taşan" yerleşim uymuyordu. Altın ve mavi kart üzerinde deneme görseli çıkarıldı (`data/build/portrait-review/card-mock.jpg`); arkaya zemin dairesi koymadan, başı kartın sağ üstüne `contain` ile oturtmak seçildi. Zincir düğümleri ve Kadro Kur yuvaları da kare ve `contain` oldu. Cihazda henüz görülmedi.
- **Mağaza metinleri.** Türkçe ve İngilizce ad, kısa açıklama, tam açıklama, App Store alt başlığı ve anahtar kelimeleri `docs/magaza-metinleri.md` dosyasına yazıldı; hepsi karakter sınırlarının içinde (betikle sayıldı). Ekran görüntüleri yeni portre ve armaları içeren derlemeden alınacak.
- **Portre üretimi.** 22.28'de hâlâ indirme aşamasında: 10.783 kaynak fotoğrafın 3.873'ü inmişti (dakikada yaklaşık 65).

### Apple jetonunun iptali

- Hesap silinince "Apple ile giriş" jetonu artık iptal ediliyor (App Store incelemesinin şartı). Uygulama girişte yetki kodunu da gönderiyor; sunucu yenileme jetonunu saklıyor ve silmede iptal ediyor.
- Anahtar (`AuthKey_AAGV57MPNC.p8`) sunucunun gizli klasörüne kondu, `.env` dosyasına üç ayar eklendi, sunucu dağıtıldı; 14. veritabanı geçişi canlıda uygulandı.
- Anahtar Apple'a karşı sınandı: uydurma bir kodla `auth/token` "kod geçersiz" (`invalid_grant`) yanıtı verdi, yani istemci gizlisi kabul ediliyor (reddedilseydi `invalid_client` dönerdi). `auth/revoke` uydurma jetona da 200 döndürüyor; Apple'ın belgelenmiş davranışı.
- Gerçek bir Apple hesabıyla uçtan uca deneme iOS derlemesi telefona kurulunca yapılabilir. Uygulama tarafı sonraki derlemeyle gelir; eski derleme kod göndermediği için sunucu onunla da çalışmayı sürdürüyor.

### Kalıcı oyuncu kimlikleri

- Oyuncu kimlikleri artık depodaki `data/registry/player_ids.csv` kaydından geliyor (72.435 satır, 1,4 MB). Kayıt mevcut veritabanından tohumlandı; hiçbir kimlik değişmedi.
- Doğrulama: veri hattının birleştirme adımı önbellekteki kaynaklarla bellekte yeniden çalıştırıldı (12 saniye, hiçbir dosya yazılmadan); 72.435 oyuncunun kimliği ve kaynakları mevcut veritabanıyla birebir aynı çıktı, kayıt değişmedi.
- Veri testleri 61 oldu; biri (`test_every_listed_portrait_has_an_image_file`) portre üretimi sürdüğü için şimdilik başarısız, üretim ve `export` bitince geçecek.

### Emülatörde doğrulama

Derleme göndermeden, bekleyen arayüz değişiklikleri emülatörde Expo Go ile açılıp denendi. Satın alma, reklam ve Google ile giriş modülleri Expo Go'da yok; kod bunları zaten koşullu yüklediği için uygulama onlarsız açılıyor.

- **Armalar.** XOX ve günün bulmacası ızgarasında Skia ile doğru çiziliyor (Barcelona, PSG, Juventus, Inter, Fenerbahçe, Galatasaray, Beşiktaş ve diğerleri görüldü).
- **Kart yerleşimi.** Yeni baş portresi kartın sağ üstünde, çenesi ad şeridinin üstünde duruyor. Sınama için geçici bir klasörden başka bir oyuncunun görseli sunuldu; üretim klasörüne dokunulmadı.
- **Bulunan sorun.** Günün bulmacasında cevabın yüzdesini gösteren rozet sağ üst köşedeydi ve yeni yerleşimde başın üstüne biniyordu. Rozet sol sütuna, bayrağın altına alındı ve boyutu hücreyle ölçeklenir oldu.
- **Bağlantı uyarısı.** Uçak kipi açılınca üstte kırmızı şerit çıkıyor, kapatılınca kayboluyor.
- **Klavye.** Futbolcu arama açılınca yazılım klavyesi kendiliğinden açılıyor.
- **Uyarı metni.** İlk açılış ekranlarında ve rakip arama ekranında görünüyor.
- Denenemeyenler: puan koruma (reklam modülü gerekir), şifremi unuttum ekranı, zincir ve kadro ekranlarındaki portreler.
- Not: Expo sunucusu `CI=1` ile başlatılırsa dosya değişikliklerini izlemez; emülatörde kod değişikliğini görmek için onsuz başlatılmalı.

### Toplu portre üretimi: ara durum (9 Ekim 2026, 01.05)

- **İndirme** (21.52–00.15): bilinirliği 20 ve üstü 10.783 oyuncunun 10.666'sının fotoğrafı serbest lisanslı ve indi; 117'si lisans yüzünden elendi.
- **Kırpma** (00.15–00.27): 8.053 fotoğraf kullanılabilir yüz verdi. Elenenler: yüz bulunamadı 1.383, yüz dönük 530, bulanık 322, kalabalık 284, dar kadraj 94.
- **Büyütme aşaması çöktü.** Küçük, bulanık ya da yüzü bulunamayan 2.544 fotoğrafın yüksek çözünürlüklü kopyası indirilirken tek bir indirme yarıda kesildi (`IncompleteRead`); indirme işlevi bu hatayı yakalamadığı için aşama durdu ve betik çizime geçti. Hiçbir kırpma değişmedi, yani çizim tutarlı girdilerle çalışıyor. İndirme işlevi düzeltildi; eksik büyük kaynaklar çizim sürerken ayrıca indiriliyor (çizimin okuduğu dosyalara dokunmaz).
- **Çizim** 00.35'te başladı; hız dakikada 12 görsel (görsel başına 5 saniye; ilk ölçümdeki 3,7 saniyeye kesim ve kayıt dahil değildi). 8.053 görselin bitişi yaklaşık 11.45.
- **Sonrası.** Çizim bitince büyütme aşaması yeniden çalıştırılacak, daha iyi kırpması çıkan oyuncuların görseli silinip yeniden çizilecek, yeni kurtarılanlar eklenecek. Çizim çalışırken kırpmalar değiştirilmemeli: çizim, yüz konumlarını başlarken okuyor.

### Yeni uygulama ikonu (9 Ekim 2026)

- Kullanıcı yeni bir amblem verdi: üzerinde ChallengeGoal bandı olan 3B top, volt halka ve hız çizgileri. İki dosyadan şeffaf olanı kaynak alındı (`data/branding/artwork/emblem.png`); koyu zeminli olan aynı çizimin düz zemine basılmış hali.
- Çizim 1024 pikselin yalnızca yüzde 43'ünü kaplıyor ve ortada değildi; olduğu gibi kullanılsa top ana ekranda çok küçük kalırdı. `data/branding/icons.py` amblemi halkaya göre ölçekleyip yerleştiriyor: iOS ikonunda halka tuvalin yüzde 61'i, Android uyarlanır ikonunda yüzde 47'si (güvenli alanın içinde), tek renkli ikon parlaklık eşiğiyle aynı çizimden türetiliyor.
- Aynı amblem açılış ekranına, Play simgesine (512), tanıtım görseline, sitenin logosuna, site simgelerine ve paylaşım görseline de kondu; site görselleri sunucuya yüklendi. Gol paketi simgelerindeki altın-mavi top para birimi simgesi olduğu için değişmedi.
- Kaynak 1,7 kat büyütüldüğü için 1024 piksellik ikonda yazı ve dikiş kenarları hafif yumuşak; telefon boyutlarında fark edilmiyor. Daha yüksek çözünürlüklü bir kaynak gelirse betik yeniden çalıştırılır.
- Uygulama ikonu sonraki derlemeyle değişir. Önizleme: `data/build/store/icon-preview.png`.

### 3B logo animasyonları, gol simgesi ve tasarımlı posta (9 Ekim 2026)

- **İstek.** Kullanıcı three.js ile hazırlanmış bir tasarım paketi getirdi ve nerede kullanılacağını söyledi: Gol kazanınca, Kupa kaybedince, Alev (yatay) sitenin başlığında; gol ve gol paketi simgeleri de yeni top olacak.
- **Karar.** Animasyonlar gerçek zamanlı 3B yerine tasarımın kendi sahnesinden alınmış şeffaf animasyonlu WebP olarak kondu (gerekçe teknik mimaride). Küçük gol simgelerinde bantsız top kullanıldı: 14-28 piksel boyutunda bant okunmayan koyu bir lekeye dönüşüyordu.
- **Yakalama.** Başsız Chrome'da zamanı elle ilerleten bir sürücüyle Gol 78, Kupa 96, Alev 79 kare alındı. Gol sahnesi, topun kadraja girişi görünsün diye 1,5 oranında geniş çizildi.
- **Doğrulama.** Emülatörde kaybedilen bot maçında kupa sahnesi oynadı; kazanma sahnesi, eşleme geçici olarak değiştirilerek aynı ekranda görüldü ve değişiklik geri alındı. Günlük ödül penceresinde bantlı top, sayaçlarda bantsız top görüldü. Gerçek bir galibiyetle sonuç ekranı denenmedi.
- **Site.** Başlıktaki logo ve yazı, alev animasyonlu topla değişti; beş sayfa da güncellendi ve yayına alındı.
- **Mağaza.** Gol paketi simgeleri yeni topla yeniden üretildi (`data/build/store/goals_cg_*.png`); Play Console'daki ürünlere kullanıcı yeniden yüklemeli.
- **Posta.** Kullanıcı şifre sıfırlama postasının geldiğini ama tasarımının kötü olduğunu söyledi. HTML tasarım yazıldı, sunucuya dağıtıldı, `destek@` adresine Türkçe ve İngilizce birer örnek gönderildi (Resend ikisini de kabul etti).
- **Depo ayarı.** `deploy/.gitattributes` `.webp` dosyasını metin sayıp satır sonlarını değiştiriyordu; `binary` satırı eklendi, depodaki kopyanın sitedekiyle aynı olduğu özetle doğrulandı.
- **Portre üretimi.** Yüksek çözünürlüklü 2.287 kaynak fotoğrafın hepsi indi (52 dakika). Çizim sürüyor.

### XOX'ta beraberliğin kalkması (9 Ekim 2026)

- **İstek.** Kullanıcı beraberlik olmamasını, üçlü imkânsızlaşınca "en çok kareyi alan kazanır" uyarısı çıkmasını istedi. Üç noktayı seçenekli sorularla kararlaştırdı: üçlü imkânsızlaşınca maç sürer; paslarla biten eşit maçta az hata yapan, o da eşitse ikinci başlayan kazanır; beraberlik bütün oyunlarda kalkacak.
- **Tespit.** XOX'ta beraberlik yalnızca art arda dört pasla biten ve hücreleri eşit olan maçta çıkıyordu; dolu tahtada zaten çıkamıyordu.
- **Yapılan.** Motor her tarafın hatasını sayıyor ve maçı kimin başlattığını tutuyor; bitişte kazanan her zaman belli. Uygulama uyarıyı ve yeni sonuç açıklamalarını gösteriyor. Sunucu dağıtıldı; uygulama tarafı sonraki derlemede.
- **Diğer oyunlar.** Kullanıcı öbür oyunlarda beraberliğin zaten imkânsız olduğunu düşünüyordu. Kod okundu: Zincir (üç tura ilk ulaşan) ve Açık Artırma'da (üç turun ikisi) gerçekten çıkamıyor. Kart Düellosu (yedi tur, tur berabere bitebilir), Kadro Kur (toplam değer), Hangisi Yüksek (üçer devrede doğru sayısı), İlk 10 (iki listede sıra puanı) ve Kariyer Yolu'nda (dört tur, tur kazanansız bitebilir) puanlar eşit bitebiliyor. Bunlar için eşitlik kuralı kullanıcıya sorulacak.
- Uyarının görünümü emülatörde henüz görülmedi; kural motor testleriyle doğrulandı.

### Diğer oyunlarda eşitlik ve site düzeltmeleri (9 Ekim 2026)

- **Hız kuralı.** Kullanıcı beş oyunda eşitliği "daha hızlı olan kazanır" ile çözmeyi seçti (öbür seçenekler: oyuna özel ölçüt, uzatma turu). Beş odaya düşünme saati eklendi, sunucu dağıtıldı. Uygulamanın yeni sürümü sonucu "Puanlar eşit, daha hızlı olan kazandı" diye açıklayacak.
- **Site: kullanıcının bulduğu üç hata.** (1) Örnek XOX ızgarasının satırlarında lig adları vardı; oyun lig değil kulüp ve ülke kullanıyor. Satırlar Galatasaray, Real Madrid ve Bayern Münih oldu, uygulamadaki arma üreticisinden alınan armalarıyla. (2) "İnternet gerekiyor mu?" cevabı yalnızca XOX'ta bot varmış gibi okunuyordu; bot sekiz oyunun hepsinde var, cevap buna göre yazıldı ve internetsiz oynama vaadi kaldırıldı. (3) Öne çıkan sayılardan "1.200+ çizim portre" ve "3 zorluk" kaldırıldı; kullanıcıya göre bunlar uygulamayı öne çıkaran şeyler değil. Yerlerine 70.000+ futbolcu ve gerçek rakiple canlı maç kondu. İngilizce sayfa da aynı şekilde düzeltildi.
- Ders: tanıtım metni yazarken her iddia koddan doğrulanmalı; "özellik" diye dolgu maddesi konmamalı.

### Kalıcı bot kadrosu ve sitedeki futbolcu kartları (9 Ekim 2026)

- **Sorun (kullanıcı buldu).** İlk oyunculara gerçek oyuncu gibi görünen botlar çıkıyor; oyuncu lider tablosuna bakınca kendisini yenen adı bulamıyor. Kullanıcı bunu konuşmadan karar verilmemesini istedi.
- **Seçenekler ve karar.** Üç yol sunuldu: kalıcı bot kadrosu, botu açıkça göstermek, tabloyu ilk 10 ile sınırlamak. Kullanıcı kalıcı kadroyu seçti; şartlar: botlar ilk sıralara çıkmaz, gerçek oyuncu arttıkça azalır, koşullarda ve SSS'de genel bir yapay zekâ rakip açıklaması bulunur. Bota karşı online maçların puanlı kalmasını da seçti.
- **Yapılan.** Botlar işaretli hesaplar oldu; kadro, seçim, puan ve tablo kuralı yazıldı (ayrıntı teknik mimaride "Bot kadrosu"). Sunucu dağıtıldı, 15. veritabanı geçişi canlıda; kadro ilk bot maçında oluşacak. Canlıda o an 15 gerçek hesap vardı.
- **Metinler.** Koşullardaki bot cümlesi puan ve tabloyu da kapsayacak şekilde genişletildi, siteye yeni bir SSS maddesi eklendi. Sitede, mağaza metninde ve uygulamada "gerçek bir rakiple" ifadeleri "online" ifadesiyle değiştirildi; "1'e 1: gerçek rakiple canlı maç" sayısı (aynı gün benim eklediğim) "canlı online maç" oldu.
- **Site: örnek ızgara.** Kullanıcının isteğiyle X ve O harfleri yerine uygulamadaki gibi altın ve mavi zeminli gerçek futbolcu kartları kondu (Arda Turan, Taffarel, Roberto Carlos, Zidane, Ribéry; mevki, portre ve ad). Portreler yeni üretimden; kaynak fotoğrafların yazar ve lisansı ızgaranın altındaki "Görsel kaynakları" bölümünde. Hamit Altıntop'un portresi bulanık olduğu için Bayern hücresinde Ribéry kullanıldı.
- Canlıda gerçek bir bot maçıyla uçtan uca denenmedi; kural sunucu testleriyle doğrulandı.

### Toplu portre üretiminin bitişi (9 Ekim 2026)

- **Ana üretim.** Çizim 00.35'te başladı, kullanıcı oyun oynamak için 03.50 civarında durdurdu, 04.30'da kaldığı yerden sürdü ve 10.51'de bitti: 7.214 portre. Hız, başka iş çalışmazken saatte 825 portre (görsel başına 4,4 saniye).
- **Büyütme aşamasının yeniden çalışması** beklenenden az işe yaradı: 2.544 adayın yalnızca 65'inin kırpması iyileşti, 57 portre eklendi. Çoğu fotoğrafın aslı zaten küçük.
- **Gözden geçirme.** Yeni `review` aşaması çizimleri ölçüp kötüleri ayırıyor. İlk eşik (40) fazla sertti: ölçüm yöntemi gözle karar verdiğim sayfalardakinden farklı olduğu için 250 kabul edilebilir portreyi de reddetti. İki ölçüm karşılaştırılıp eşik 33'e çekildi, o portreler geri alındı.
- **Ünlülerde eksik.** Ayıklamadan sonra en tanınmış 100 oyuncunun 24'ü portresizdi (Arda Güler, Hakan Şükür, Lewandowski, Maradona, Totti...). Yeni `alternatives` aşaması bilinirliği 30 ve üstü 750 oyuncu için Commons'taki diğer fotoğrafları denedi.
- **Bu aşamadaki hatam.** İlk sürüm, başarısız adayları denerken oyuncunun mevcut kırpmasını siliyordu; denemede fotoğrafı bulunan Arda Güler, Hakan Şükür ve Fatih Tekke tam çalıştırmada kırpmalarını kaybetti. Denemeler ayrı dosyaya alındı, silinen kırpmaları geri kuran adım eklendi, denenen dosyalar kaydedilir oldu.
- **Gözle tarama.** Yeni kaynak bulunan en tanınmış 120 oyuncunun portresi sayfa halinde incelendi; 14'ü kötüydü (yüzü elle kapalı, eski gazete baskısı, poster çerçevesi, kollar havada) ve ret listesine yazıldı. Kalan portreler yalnızca otomatik ölçütlerle denetlendi.
- **Sonuç.** 7,034 portre (önce 1.232). En tanınmış 100 oyuncunun 89'i, ilk 500'ün 437'ü, ilk 1.000'in 831'i kapsanıyor. İlk 100'de eksik kalanların hiç serbest fotoğrafı yok ya da tek fotoğrafları kullanılamıyor.
- **Emülatör.** Şifremi unuttum ekranı (posta gönderilemediğinde hata mesajı dahil) ve XOX'taki "üçlü artık mümkün değil" uyarısı görüldü; ikisi de doğru.
- **Bekleyen.** `export` çalıştırılmadı: uygulama veritabanını ve veri sürümünü değiştirdiği için derlemeyle birlikte yapılacak, derleme kullanıcının onayını bekliyor.

### Onuncu derleme ve yeni portrelerin yayına alınması (9 Ekim 2026)

- Kullanıcı 13.20 civarında "derle" dedi. `export` çalıştırıldı: 7.034 portre kaydedildi, 7.023'ü uygulama veritabanında (kalan 11 oyuncu uygulamanın küçültülmüş listesinde yok). Veri sürümü `20261009103506` oldu.
- Android üretim derlemesi `f5ce1919` 13.53'te bitti (sürüm kodu 10). Kuyruk bu kez yaklaşık yarım saat sürdü.
- Portreler derleme beklenirken sunucuda ayrı klasöre yüklendi (7.034 dosya, 173 MB); derleme bitince klasör değiştirildi ve sunucu yeni veriyle dağıtıldı. Eski çizgi roman tarzı görseller sunucuda `data/portraits-comic` altında duruyor.
- Bu andan itibaren sürüm kodu 8, veri sürümü uyuşmadığı için online maçta "uygulamayı güncelle" hatası verir.
- Derlemeye giren ve telefonda henüz görülmemiş parçalar: puan koruma düğmesi, Zincir ve Kadro Kur'daki portreler, gerçek galibiyette gol sahnesi, bot kadrosuyla oynanan maçın tabloya yansıması.

### Dört yeni dil ve uluslararası pazar (9 Ekim 2026)

- **İstek.** Uygulama beş büyük ligi ve Türkiye'yi kapsıyor, yayın da o ülkelere yapılacak; Almanca, İspanyolca, Fransızca ve İtalyanca gerekli. Kullanıcının kararları: Türkiye dışı için tek bir uluslararası pazar, altı ülkede aynı gün yayın, mağaza, posta, bildirim, site ve yasal metinlerin hepsi çevrilecek. Sonradan kapsamı daralttı: yeni portre üretimi yok, büyük işler sonraya.
- **Çeviri.** Her dil ayrı bir alt görevde çevrildi: uygulamanın 538 metni, posta, bildirimler, ana sayfa, üç yasal sayfa, mağaza metni. Her biri anahtar ve yer tutucu eşleşmesi, HTML etiket sırası ve mağaza karakter sınırlarıyla denetlendi. İngilizce yasal sayfalar da bu sırada yazıldı (önceden yalnızca Türkçeydi).
- **Uluslararası pazar.** `markets.csv` dosyasına `int` pazarı eklendi; bilinirlik İngilizce, Almanca, İspanyolca, Fransızca ve İtalyanca Vikipedi'den, her dil eşit ağırlıkla hesaplanıyor (ayrıntı teknik mimaride). İngilizce kullananlar da artık bu pazarda; önceden Türkiye pazarına düşüyorlardı.
- **Okunma sayıları.** Beş dilde 171 bin madde API ile günler sürecekti (dakikada 60 madde; madde başına uç 429 veriyor). Eylül 2026 aylık dökümü (6,3 GB) aria2c ile aynalardan indirildi ve 9 dakikada okundu. Hat artık `build --views-month` ile dökümü kendisi okuyabiliyor.
- **Bulduğum iki sorun.** Uluslararası pazarda kolay seviyede 96 ızgara çıkıyordu; yerli kulüp yerleri boş kaldığı için havuz 20 kulübe düşmüştü. Yerler diğer kulüplere verildi, her seviyede 1.500 ızgara var. İkincisi, Wikidata'nın İtalyanca, İspanyolca ve Fransızca kulüp etiketleri çoğunlukla resmî uzun ad; belirgin uzun olanlar İngilizcesiyle değiştiriliyor.
- **Değişmeyenler.** Oyuncu kimlikleri, Türkiye pazarının puanları ve 4.500 Türkiye ızgarası birebir aynı (karşılaştırıldı).
- **Portreler.** Yeni üretim yapılmadı. Mevcut 7.034 portre uluslararası pazarın en tanınmış 100 oyuncusunun 100'ünü, ilk 500'ün 472'sini, ilk 1.000'in 895'ini kapsıyor; Türkiye pazarından daha iyi.
- **Site.** Altı dilde yayında: ana sayfa, gizlilik, koşullar, hesap silme. Başlıktaki tek "EN" bağlantısının yerine dil menüsü geldi. Sayfalar yerelde masaüstü ve telefon genişliğinde görüldü, yayından sonra hepsinin açıldığı denetlendi.
- **Emülatör.** Uygulama Almanca ve İtalyanca açıldı: karşılama, ana ekran, günün bulmacası (uluslararası ızgara, o dildeki kulüp ve ülke adları), arama ve kart (AB, DIF) doğru.
- **Bekleyen.** Yeni veri sürümü `20261009123459` depoda ama sunucuya dağıtılmadı: dağıtılırsa telefondaki onuncu derleme "uygulamayı güncelle" hatası verir. Sunucu dağıtımı on birinci derlemeyle birlikte yapılacak; derleme kullanıcının onayını bekliyor. Posta ve bildirim çevirileri de o dağıtımla canlıya çıkar.

### On birinci derleme ve altı dilin yayına alınması (9 Ekim 2026)

- Kullanıcı "derle ve dağıt" dedi. Android üretim derlemesi `47883573` 15.42'de başladı, 15.58'de bitti (sürüm kodu 11).
- Sunucu derleme biter bitmez yeni veriyle dağıtıldı: veri sürümü `20261009123459`, sağlık ucu yanıt veriyor. Posta ve bildirim çevirileri de bu dağıtımla canlıda.
- Bu andan itibaren sürüm kodu 10, veri sürümü uyuşmadığı için online maçta "uygulamayı güncelle" hatası verir.
- Bot kadrosu kararı: ortak lider tablosunda iki pazarın botları birlikte görünecek, pazar başına 48 bot kalıyor.
- Telefonda henüz görülmemiş olanlar: dört yeni dil, uluslararası pazarın ızgaraları, onuncu derlemeden kalan parçalar (puan koruma, Zincir ve Kadro Kur portreleri, gol sahnesi, botun tabloya yansıması).

### Tanıtım videosu ve paylaşım görseli (9 Ekim 2026)

- Kullanıcı Instagram ve benzeri yerlerde paylaşmak için tanıtım istedi; o sırada oyun oynadığı için ekran kartına dokunmayan, düşük öncelikli bir yol seçildi (emülatör açılmadı).
- 23,5 saniyelik dikey video ve 1080×1350 akış görseli, sitenin görünümüyle yazılmış tek bir sayfadan kare kare yakalanarak üretildi. Araç `data/branding/promo/` içinde; ayrıntı teknik mimaride.
- Alev topu 640 pikselde videoda küçük kaldığı için 1.400 piksele yeniden alındı (12 saniye).
- İlk akış görselinde kazanan çizgi kartlardaki mevki harflerini kapatıyordu; görselde çizgi yerine kazanan üç kart parlak çerçeveyle gösterildi. Videoda çizgi kısa süre göründüğü için kaldı.
- Uygulamanın gerçek ekran kaydı kullanılmadı; örnek maç sayfada yeniden çizildi (sitedeki örnekle aynı ızgara ve aynı beş futbolcu).

### Açılışta güncelleme uyarısı (9 Ekim 2026)

- **İstek.** Uygulama güncelleme gerektiriyorsa oyuncu bunu maç arama ekranında değil, uygulamaya girer girmez görmeli ve bir düğmeyle mağazaya gidebilmeli.
- **Yapılan.** Sunucuya `GET /v1/version` ucu eklendi; uygulama açılışta ve arka plandan dönüşte kendi sürümüyle karşılaştırıyor ve gerekirse tam ekran uyarı gösteriyor. Maç ekranındaki "güncelle" hatasına da aynı düğme kondu. Metinler altı dilde.
- **Zorunlu.** İlk sürümde uyarıyı "Şimdi değil" ile kapatılabilir yapmıştım (mağaza güncellemesi her telefona aynı anda ulaşmadığı için). Kullanıcıya soruldu, zorunlu olmasını seçti: düğme kaldırıldı, metin "Devam etmek için…" oldu, geri tuşu uygulamadan çıkarıyor.
- **Emülatör.** Yerel sunucuya daha yeni bir veri sürümü verilerek uyarı görüldü (Türkçe ve İtalyanca). "Güncelle" emülatörde Play Store olmadığı için mağazanın web sayfasını tarayıcıda açtı. Zorunlu halde geri tuşu ana ekrana döndürdü, uygulama yeniden açılınca uyarı yine geldi.
- **Ders.** Uyarı penceresindeki öğelerin `uiautomator` koordinatları ilk okumada durum çubuğu kadar kayık çıktı; dokunma boşa gitti. Ekran görüntüsündeki konum esas alınmalı.
- **Derleme.** Kullanıcı "şimdi derle ve dağıt" dedi; on ikinci derleme başlatıldı, sunucu yeni uçla dağıtıldı (veri sürümü değişmediği için on birinci derleme çalışmaya devam eder).

### 59 saniyelik tanıtım videosu (9 Ekim 2026)

- **İstek.** İlk video (23 saniye) kısa bulundu. XOX, Kart Düellosu, Açık Artırma ("say bakalım") ve Zincir'in oynanışını gösteren 59 saniyelik ikinci bir video istendi. İki ek koşul: "zorunlu reklam yok" açılışta görünmeli (en güçlü yan), video yayından sonra paylaşılacağı için "yakında" geçmemeli.
- **Yapılan.** Tanıtım sayfası kurgulara ayrıldı (`short`, `long`) ve üç yeni oyun sahnesi yazıldı. Ekranlar 7-8 Ekim'de alınmış emülatör görüntülerine bakılarak çizildi; metinler uygulamadaki çevirilerden, örnek maçların verisi veritabanından alındı.
- **Doğrulama.** "Zorunlu reklam yok" iddiası koddan denetlendi: uygulamada yalnızca `RewardedAd` kullanılıyor, geçiş reklamı ya da afiş yok.
- **Kaynaklar.** Videolarda görünen on iki yeni futbolcunun fotoğraf kaynakları sitenin altı dildeki "Görsel kaynakları" listesine eklendi; paylaşım metni bütün kaynakları sayıyor.
- **Kısa video ve görsel** de aynı açılış ve kapanışla yeniden üretildi (25,5 saniye).

### On ikinci derleme, mağaza görselleri ve videonun sesi (9 Ekim 2026)

- **On ikinci derleme** `d5c8e0b1` bitti (zorunlu güncelleme ekranıyla). Sunucu `GET /v1/version` ucuyla dağıtıldı; veri sürümü aynı kaldığı için on birinci derleme de çalışıyor.
- **Mağaza görselleri.** Kullanıcı aynı gün başvuru yapmak için iki mağazanın görsellerini istedi. On birinci derleme `bundletool` ile emülatöre kuruldu ve gerçek ekranlar yakalandı: ana ekran, günün bulmacası (sekiz ünlü oyuncu kartıyla), Kart Düellosu'nda kazanılan tur, Açık Artırma'da rakibin teklifi, Zincir. Türkçe ve İngilizce beşer görsel iki mağazanın ölçüsünde üretildi; İngilizce tanıtım görseli de eklendi.
- **Zorlandığım yer.** Bota karşı XOX maçında hamleyi yetiştiremedim: tur 15 saniye, benim bir komutla sonraki arasındaki gecikmem daha uzun, `uiautomator` da maç sırasında bayat ekran veriyor. İki maç süre aşımıyla kaybedildi. Izgara görüntüsü için süresiz olan günün bulmacası kullanıldı; diğer oyunlarda maç açılıp saniyede bir kare alındı.
- **Bulunan küçük hata.** İngilizcede "1 guesses" yazıyor (çoğul biçimi yok); Almanca, İspanyolca, Fransızca ve İtalyancada da aynı kalıp var. Mağaza görselinde küçük puntoyla görünüyor. Sonraki derlemede düzeltilmeli.
- **Videonun sesi.** 59 saniyelik videoya (kısa videoya da) görüntüyle eşzamanlı ses efektleri eklendi. Efektler uygulamanın kendi ses dosyaları; sahneler işaretleri kendisi ürettiği için ses görüntüden kaymaz. Sesi dinleyemedim; yalnızca düzeyleri ölçtüm (tepe −3 dBFS, yazma tıkırtısı −33, kart sesi −14, kazanma melodisi −8,5 dBFS). Kullanıcı müziği sonradan kendisi ekleyecek.

### Mağaza başvuruları ve iOS derlemesi (9 Ekim 2026)

- **Google Play.** Kullanıcı mağaza girişini doldurup incelemeye gönderdi (ad: "ChallengeGoal: Futbol Düellosu", sürüm 1.0.0 (12)). Sürüm açık test kanalına gönderilmiş, üretimde yalnızca ülkeler var; tam yayın için onaydan sonra aynı paketin üretime yükseltilmesi gerekiyor. İncelemedeki listede "PC üzerinde Google Play Games" form faktörü de etkin görünüyordu; bilerek açılmadıysa kaldırılması önerildi.
- **Mağaza metinleri.** Altı dildeki kısa ve tam açıklamaların başına "zorunlu reklam yok" eklendi.
- **App Store görselleri.** İlk ürettiğim 1290×2796 ölçüsünü App Store Connect'in yeni ekranı kabul etmedi; "iPhone with Dynamic Island (medium display)" yuvası 1206×2622 ya da 1179×2556 istiyor. Görseller 1206×2622 olarak yeniden üretildi. Yeni "Header" (3840×1646) ve "Search Results" (3840×2560) alanları için de logo görselleri eklendi; arama görseli zorunlu değil.
- **iOS derlemesi.** Çoğul düzeltmesi (günün bulmacasında "1 guess") ve altı dilin iOS'a tanıtılması (`app/locales/`, reklam izni metni altı dilde) eklendi. İlk deneme Xcode'da durdu: 8 Ekim'de oluşturulan imza profili "Push Notifications" yetkisini içermiyordu. Etkileşimsiz kipte EAS eski profili geçerli sayıp yeniden kullandı; yetki App Store Connect API'siyle uygulama kimliğine eklenince eski profil geçersiz oldu ve sonraki derlemede EAS yenisini üretti. Yapı numarası 6 başarıyla bitti ve App Store Connect'e yüklendi.
- **Gol paketlerinin inceleme görseli.** Apple her paket için satın alma ekranının görüntüsünü istiyor. Emülatördeki deneme kurulumu mağazaya ulaşamadığı için ekranı fiyatsız ve soluk gösteriyor, altında da "Google Play" yazıyor; bu görüntü kullanılmadı. Kullanıcının telefonundaki gerçek ekran kırpılıp kullanılacak.
- **Bekleyen.** iOS'ta bildirimlerin ulaşması için Expo'ya Apple bildirim anahtarı (APNs) eklenmeli. App Store Connect'te kalan formlar: uygulama bilgileri, gizlilik beyanı, fiyat ve ülkeler, gol paketlerinin sürüme eklenmesi.

### iOS denemesi ve Apple yönergeleri taraması (9 Ekim 2026)

- **iOS'ta ilk deneme** (TestFlight, yapı 6) iki hata çıkardı. Arama penceresinde klavye iki kez açılıp kapanıyordu: Android için eklenen "klavye gelmediyse yeniden odakla" denemeleri iOS'ta da çalışıyor, pencere kayarken klavyeyi kapatıp açıyordu; denemeler artık yalnızca Android'de. Kart Düellosu'nda "Bu kartı oyna" düğmesi ekranın altında kalıyordu: kart boyutları pencere yüksekliğinden hesaplanıyordu, iPhone'un üst ve alt güvenli alanları düşülmüyordu; artık kullanılabilir yükseklikten hesaplanıyor. Kapalı kartın sağ kenarı da çizilmiyordu; çizim bir nokta içeri alındı (iOS'ta doğrulanmadı).
- **Kaydırma güvencesi.** Maç ekranları içerik sığmadığında dikey kayıyor; kısa ekranlarda ve iPad'in iPhone kipinde düğmeler ulaşılmaz kalmasın diye. İçerik sığdığında görünüm aynı (emülatörde XOX ve Kart Düellosu görüldü).
- **Yönerge taraması.** Kullanıcı Apple'ın inceleme yönergelerine uymayanların düzeltilmesini istedi. Eksik bulunanlar ve yapılanlar: uygulama içinde gizlilik politikası bağlantısı yoktu (5.1.1), karşılama ve hesap ekranlarına eklendi; bildirimleri uygulama içinden kapatma yolu yoktu (4.5.4), hesap ekranına anahtar eklendi; kullanıcı adları süzülmüyordu ve bildirme yolu yoktu (1.2), sunucuya ad süzgeci ve hesap ekranına "Sorun ya da oyuncu bildir" eklendi. Ayrıntı teknik mimarideki tabloda.
- **Ad süzgeci.** Kısa kelimeler yalnızca tek başına durduklarında reddediliyor; "Beşiktaş" içindeki "sik" ya da "Nazım" içindeki "nazi" yüzünden ad reddedilmesin diye.
- **Giderilemeyenler.** Futbolcu ve kulüp adlarının lisansı yok (5.2.1); uygulama içinden oyuncu engelleme yok; izleme izni penceresi AdMob'daki IDFA mesajına bağlı.
- **Doğrulama.** Sunucu 276, uygulama 143 test. Emülatörde karşılama (bağlantılar), hesap (bildirim anahtarı, bildirme, bağlantılar), XOX ve Kart Düellosu ekranları görüldü. iOS'ta görülmedi; yeni derleme gerekiyor.

### iOS yapı 7 ve Android'de düşen derleme (9 Ekim 2026)

- **iOS yapı 7.** Yönerge düzeltmelerini taşıyan derleme `8cf99698` bitti, App Store Connect'e yüklendi ve Apple tarafından işlendi (durum VALID). TestFlight'ta denenebilir; sürüm sayfasında yapı 6 yerine 7 seçilmeli.
- **Android'de sürüm kodu 13 derlenemedi.** EAS yalnızca "bilinmeyen Gradle hatası" dedi; günlükte asıl neden `lintVitalRelease` adımıydı: `"NSUserTrackingUsageDescription" is translated here but not found in default locale` (altı hata, dil başına bir). `app.json` içindeki `locales` ayarı bu Expo sürümünde Android'e de uygulanıyor ve dil dosyasındaki her anahtarı `values-b+<dil>/strings.xml` içine yazıyor; iOS'a özel izin metninin Android'in varsayılan dilinde karşılığı olmadığı için lint bunu ölümcül hata sayıyor. Sürüm kodu 12, `locales` eklenmeden önce derlendiği için sorun o zaman görülmedi; iOS derlemesi de etkilenmez.
- **Düzeltme.** Altı dil dosyasında (`app/locales/<dil>.json`) metin `ios` anahtarının altına alındı. Expo'nun çözümleyicisi iki platform için ayrı ayrı çağrılarak denendi: iOS aynı anahtarı almaya devam ediyor, Android'e hiçbir metin yazılmıyor.
- **Sürüm kodu 14.** Düzeltmeden sonra derleme `bbb04577` 20.53'te başladı, 21.09'da bitti; lint adımı geçti. Paket emülatöre kurulup açıldı: ana ekran geliyor, güncelleme ekranı çıkmıyor (veri sürümü sunucuyla aynı), hesap ekranında bildirim anahtarı, bildirme bağlantısı ve yasal bağlantılar görünüyor. Kullanıcı bu paketi Play'e sürüm kodu 12'nin güncellemesi olarak yükleyecek.
- **Günlüğü okuma.** EAS derleme günlüğü Brotli ile sıkıştırılmış geliyor; Python'un `urllib`'i açmıyor, Node'un `fetch`'i açıyor. Satırlar JSON; Gradle hatası `RUN_GRADLEW` aşamasının sonunda.

### App Store Connect formları (10 Ekim 2026)

- Kullanıcı App Store Connect'te formları dolduruyor; cevapları ekran ekran birlikte belirledik. Gol paketleri gönderim taslağına eklenmişti ama sürüm yoktu; ilk paketler sürümle birlikte incelenir, sürüm sayfasından "Add for Review" ile aynı taslağa eklenir.
- **Yaş derecesi.** Soru formu 4+ hesapladı. Kullanım koşullarımız en az 13 yaş istediği ve Apple bu durumda derecenin ona uymasını şart koştuğu için 13+ seçilmesini önerdim.
- **Gizlilik beyanı.** Cevaplar gizlilik politikasından ve koddan çıkarıldı; AdMob'un topladıkları için Google'ın yayımladığı eşleme okundu. Tablo teknik mimaride ("App Store Connect beyanları").
- **Kontrol edilenler.** Bağlantılar uygulama içi tarayıcıda değil telefonun tarayıcısında açılıyor; sohbet yok; goller sabit jokerlere harcanıyor, rastgele ödül yok; canlı sunucuda Apple satın alma doğrulama ayarları tanımlı. iOS'ta deneme satın alması hâlâ yapılmadı.
- **Kullanıcıda kalanlar.** AdMob IDFA mesajının yayımlanması artık şart (izleme beyan ediliyor); ülke seçiminde Vietnam ve Çin dışarıda bırakılacak; göndermeden önce TestFlight'ta sandbox satın alması denenecek.

### Sunucunun taşıyabileceği yük (10 Ekim 2026)

Kullanıcı mevcut sunucunun kaç aktif kullanıcı kaldıracağını sordu. Bakılanlar ve bulunanlar:

- **Donanım.** Contabo VPS: 4 sanal çekirdek (AMD EPYC), 8 GB bellek, 96 GB disk. Boşta: bellek kullanımı 725 MB, yük ortalaması 0,2; sunucu süreci 160 MB.
- **Mimari.** Tek Node süreci (Docker içinde, önünde Caddy); oyun odaları bellekte, veritabanı eşzamanlı `node:sqlite`. Yani dört çekirdekten biri kullanılır ve uzun süren her sorgu o sırada bütün maçları bekletir.
- **İlk tavan: sıralama tablosu.** `progress/leaderboard.ts` her istekte puanı olan bütün oyuncuları okuyup JavaScript'te sıralıyor; önbellek yok. Gerçek kodla, sahte veriyle, geliştirme makinesinde ölçüldü (oyuncu başına üç oyun puanı ve üç maç):

| Puanı olan oyuncu | Tüm zamanlar | Bu hafta |
|---|---|---|
| 1.000 | 3,5 ms | 4,2 ms |
| 10.000 | 45 ms | 54 ms |
| 50.000 | 534 ms | 620 ms |
| 100.000 | 1.301 ms | 1.432 ms |

  Süre eşzamanlı oyuncu sayısına değil kayıtlı oyuncu sayısına bağlı ve doğrusaldan hızlı büyüyor. VPS çekirdeği geliştirme makinesinden yavaş olabilir.
- **Ölçülmeyenler.** Aynı anda kaç maçın taşınabileceği ölçülmedi; birkaç bin eşzamanlı oyuncu tahmini mesaj sıklığına ve bellek kullanımına dayanan bir kestirim. Gerçek sayı için yük testi gerekir.
- **Öneri.** Sıralama tablosunu kısa süreli önbelleğe almak ve ilk 50'yi sorguda sınırlamak (yalnızca sunucu değişikliği, uygulama güncellemesi gerekmez); ardından yük testi. Kullanıcının kararı bekleniyor.

### Site SSS'si ve yönetim panelinden bildirim (10 Ekim 2026)

- **Site SSS'sindeki iki madde.** Kullanıcı iki cevabın değişmesini istedi. "İnternet gerekiyor mu?" cevabı yanlıştı: koda bakıldı, XOX'un bota karşı modu cihazda çalışıyor (diğer yedi oyunun bot maçları sunucudan geçiyor). Yeni cevap: online maçlar, günün bulmacası ve lider tablosu için internet gerekir; bağlantı yokken XOX bota karşı oynanır. "Rakiplerim hep gerçek oyuncular mı?" maddesi sıradaki yapay zekâ rakibi açıklıyordu; kullanıcı bunun bilinmesini istemiyor. Madde "Rakip bulmak uzun sürer mi?" ile değiştirildi; cevap rakibin gerçek olduğunu da vaat etmiyor. Altı dildeki sayfada ve mağaza metinlerinde (`docs/magaza-metinleri.md`) aynı iki cümle düzeltildi; site yayına alındı.
- **Dokunulmayanlar.** Kullanım koşullarındaki "karşına bilgisayar kontrollü bir rakip (bot) çıkabilir" cümlesi hukuki metin olduğu için bırakıldı; kullanıcıya bildirildi. Play Console ve App Store Connect'e girilmiş açıklamalardaki iki cümleyi kullanıcının elle değiştirmesi gerekiyor.
- **Elle bildirim.** Kullanıcı yönetim paneline bütün kullanıcılara bildirim gönderebileceği bir alan istedi. Panele altı dilli bir form, sunucuya `POST /v1/admin/notifications` ucu ve `broadcasts` tablosu eklendi; ayrıntı teknik mimaride ("Yönetim paneli").
- **Kararlar.** Tek metin herkese gitmez: Almanca cihaza Türkçe bildirim gitmesin diye metinler dil başınadır ve boş diller için İngilizceye düşmek seçenektir. Geri alınamayan bir işlem olduğu için iki adımlı onay, bir dakikalık ara ve gönderim kaydı var.
- **Doğrulama.** Sunucu 285 test (dokuzu yeni). Yerel sunucuda altı sahte cihazla, gerçek tarayıcıda denendi: eksik metin uyarısı, dil başına hedef sayıları, onay adımı, gönderim ve geçmiş satırı. Sahte anahtarlar gerçek bildirim servisine gitti; servis hepsini "kayıtlı değil" diye reddetti ve sunucu onları listeden sildi. Gerçek bir cihaza giden bildirim görülmedi; canlıda deneme gönderimi yapılmadı.
- **Yayın.** Canlı veritabanı yedeklendi, süren maçın bitmesi beklendi ve sunucu dağıtıldı. Panel yeni bölümle açılıyor; hedef kitle 24 cihaz (Türkçe 6, İngilizce 18). Anahtarsız gönderim isteği reddediliyor.

### iOS bildirim anahtarı (10 Ekim 2026)

- Kullanıcı Apple'da takım kapsamlı bir bildirim anahtarı (APNs, Sandbox & Production; Key ID `KMYRPQJGJT`) oluşturup Expo'da projenin iOS kimlik bilgilerine yükledi. Dosya depo dışındaki gizli klasörde.
- Sunucuda kayıtlı üç iPhone vardı. Kullanıcının seçtiği hesabın (`yusufb`) cihazına tek bir deneme bildirimi gönderildi; Expo bileti ve Apple'ın teslim makbuzu `ok` döndü. Bildirimin ekranda göründüğünü kullanıcı doğrulayacak.
- Yeni derleme gerekmedi; anahtar yalnızca Expo'nun bildirim servisinde kullanılıyor.

### App Store'un bilgi isteği (10 Ekim 2026)

- Apple ilk başvuruyu "Guideline 2.1 - Information Needed" ile geri çevirdi: hesabın inceleme geçmişi kısa olduğu için fiziksel cihazda çekilmiş bir ekran kaydı ve yedi maddelik bilgi istiyor (amaç ve kitle, erişim, dış servisler, bölgesel farklar, üçüncü taraf içerik, satın almalar). Bir hata bildirimi değil.
- Cevap metni koddan ve yasal metinlerden doğrulanarak yazıldı; `docs/magaza-metinleri.md` içinde ("App Store inceleme notu"). Metin online sırada rakip yoksa bilgisayar kontrollü bir rakibin geldiğini açıkça söylüyor: incelemeciye yanlış bilgi verilmez, kullanım koşulları da aynısını yazıyor.
- Kontrol edilenler: sunucunun satın alma doğrulaması canlı uç anahtarı reddedince sandbox ucuna geçiyor (inceleme ve TestFlight satın almaları sandbox'tadır); misafir hesap satın alamıyor, bu yüzden satın alma adımı üye hesabıyla gösterilecek.
- Ekran kaydını kullanıcı kendi iPhone'unda çekecek; çekim sırası sohbette verildi.

### Eksik yaz transferleri ve güncel kadro kaynağı (12 Ekim 2026)

- **Bildirim.** Kullanıcı Ugochukwu'nun Galatasaray'da olduğunu ama Kariyer Yolu'nda görünmediğini söyledi. Oyuncunun kaydı Burnley'de bitiyordu.
- **Neden.** Tek oyuncuya özgü değil. transfermarkt-datasets kaynağı 5 Eylül'den beri güncellenmemiş ve içinde 2026 yaz dönemi yok (Ağustos için 18 transfer, maç kayıtları Haziran'da bitiyor). Wikidata bu oyuncuda Chelsea'de kalmış. Altı büyük kulübün Vikipedi'deki güncel kadrosuyla karşılaştırınca her birinde 1 ile 9 arası oyuncunun kulübü eksik çıktı (Lukaku, Vlahović, Leão, Bernardo Silva gibi).
- **Benim hatam.** 7 Ekim'de Wikidata'daki 2026 başlangıçlı 288 kaydı (Salah → Trabzonspor, Leão → Galatasaray) söylenti sayıp atmıştım. Kulüplerin güncel kadroları bunların çoğunun gerçek olduğunu gösteriyor: Trabzonspor'un kadrosunda Salah, Galatasaray'ınkinde Leão var ve eski kulüplerinin kadrolarında yoklar. Kaynakta yaz dönemi olmadığı için gerçek transferleri "doğrulanmamış" görüp siliyordum.
- **Çözüm.** Veri hattına üçüncü kaynak eklendi: İngilizce Vikipedi'deki kulüp maddelerinin güncel kadro bölümleri (`data/pipeline/squads.py`). Kadroda görülen oyuncuya kulüp eklenir; Wikidata'daki içinde bulunulan yıl kaydı kadroda da varsa artık söylenti sayılmaz. Augsburg'un Wikidata eşleşmesi yanlış kayda gidiyordu; düzeltme dosyasına eklendi.
- **Sonuç** (yerel derleme, veri sürümü `20261012143758`): oyuncu 72.358 → 73.288 (930 yeni, silinen yok); oyuncu–kulüp kaydı 139.771 → 142.202 (2.432 yeni: 1.472'si mevcut oyunculara, 960'ı yeni oyunculara). Atılan söylenti kaydı 288 → 43. Ugochukwu'nun yolu Galatasaray'la bitiyor. Türkiye pazarında 40 oyuncunun puanı değişti; üçü belirgin (Şenol Güneş 25 → 76, Rıza Çalımbay 20 → 59, Turgay Şeren 22 → 51), çünkü Wikidata'dan yeniden çekilen madde adları düzeltilmiş.
- **Doğrulama.** Veri 82, sunucu 285, uygulama 143, kural motoru 69 test. Eklenen kayıtların en bilinen 45'i gözle okundu; hepsi yaz dönemi transferi. Vikipedi'nin kendisi yanlışsa bunu ayırt edemem: kadro sayfası tek kaynak olan 1.883 kayıt var.
- **Yayın.** Veri uygulamaya gömülü olduğu için düzeltme yeni derleme ister. Kullanıcı aynı gün uygulama içi veri indirmeyi seçti (bir sonraki başlık); yeni veri o işle birlikte depoya girdi.

### Uygulama içi veri indirme (12 Ekim 2026)

- **Karar.** Kullanıcı düzeltilmiş veri için neden yeni sürüm gerektiğini sordu; veri uygulamaya gömülü olduğu için. Seçenekler sunuldu ve kullanıcı "indirme özelliği + yeni veri"yi seçti: uygulama sunucudaki veriyi kendisi indirecek, böylece sonraki veri güncellemeleri mağaza sürümü istemeyecek.
- **Yapılan.** Sunucuya veri dosyasını veren uç ve sürüm cevabına şema sürümü ile dosya boyutu eklendi. Uygulamada sürüm kararı yeniden yazıldı, indirme, doğrulama, geçiş ve iki yeni ekran eklendi. Sunucunun veri dosyası imajdan veri birimine taşındı; veri yayını ayrı bir komut oldu. Ayrıntı teknik mimaride ("Veri güncellemesi").
- **Emülatörde denenenler** (yerel sunucu, Expo Go): uygulamada yeni veri gömülüyken sunucu eski veriyi sunuyordu; uygulama 19,4 MB'lık dosyayı indirdi, ona geçti ve o veriyle online maç açıldı (sunucu sürümü kabul etti). Sunucu yeni veriye çevrilince uygulama indirme yapmadan gömülü veriye döndü ve eski dosyayı sildi. Yeni veriyle günün bulmacasında yaz transferi Kassoum Ouattara "Fransa × Beşiktaş" hücresine doğru cevap olarak kabul edildi.
- **Denerken bulunan iki hata.** (1) Dosya kütüphanesinde "taşı" nesneyi yeni konuma çeviriyor; ardından "yarım dosyayı sil" diyerek az önce taşınan veritabanını siliyordum, uygulama boş bir veritabanı açıyordu. (2) SQLite kütüphanesi kendisine verilen klasör yolunu bir kez çözüyor; Expo Go'daki `%40...` içeren klasör adında çözülmüş yol başka bir klasöre gidiyordu. İkisi de düzeltildi; ikincisi yalnızca Expo Go'yu etkiliyordu, mağaza derlemesinde yolda özel karakter yok.
- **Doğrulama.** Sunucu 286, uygulama 150, kural motoru 69, veri 82 test. "Veriler indirilemedi" ekranı ilk hatalar sırasında gerçek cihaz ekranında görüldü. iOS'ta denenmedi; sıkıştırılmış indirme orada beklendiği gibi çalışmazsa sıkıştırmasız ikinci deneme devreye girer, o da tutmazsa oyuncu "Sonra" ile içeri girebilir.
- **Sunucu dağıtımı.** Canlı veritabanı yedeklendi, o sırada maç yoktu. Sunucu yeni kodla dağıtıldı; veri dosyası veri birimine eski sürümüyle (`20261009123459`) taşındı, depo artık yeni veriyi içerse de canlı sunucu eskisini sunuyor. `/v1/version` şema sürümünü ve boyutu veriyor, `/v1/data/20261009123459.db` 200 dönüyor (sıkıştırılmış 9 MB), başka sürüm 404.
- **Sırada.** Yeni derlemeler kullanıcının onayıyla alınacak; veri (`sh deploy/deploy.sh data`, önce `portraits`) yeni derlemeler mağazalarda olunca yayımlanacak.

### iOS yapı 8 ve Android sürüm kodu 15 (12 Ekim 2026)

- Kullanıcı iki derlemeyi onayladı. İkisi de indirme özelliğini ve yaz transferlerini içeren veriyi (`20261012143758`) taşıyor; uygulama sürümü hâlâ 1.0.0.
- **iOS yapı 8** derlendi, App Store Connect'e yüklendi ve Apple tarafından işlendi (VALID). TestFlight'ta denenebilir. iOS'ta indirme yolu henüz görülmedi.
- **Android sürüm kodu 15** derlendi ve emülatörde canlı sunucuya karşı denendi (sunucu o sırada eski veriyi sunuyordu):
  - Sürüm kodu 14'ün üzerine kurulunca uygulama, eski sürümden kalan `football-20261009123459.db` dosyasını buldu ve indirme yapmadan ona geçti.
  - Uygulama verisi silinip sıfırdan açılınca "Veriler güncelleniyor" ekranı yaklaşık iki saniye göründü; 19.357.696 baytlık dosya canlı sunucudan indi, seçim kaydedildi ve uygulama tanıtım ekranına geçti. Misafir hesapla ana ekrana kadar gidildi (canlıda `guest613105` adlı bir deneme hesabı oluştu).
- **Dikkat.** iOS yapı 8 de 1.0.0. Apple yapı 7'yi onaylarsa aynı sürüme yeni yapı eklenemez; düzeltme için 1.0.1 numaralı yeni bir derleme gerekir. Yapı 8 ancak onaydan önce başvurudaki yapının yerine konursa kullanılabilir.

### Kısa ekranda taşan oyun ekranları (12 Ekim 2026)

- **Bildirim.** Kullanıcı kendi telefonundan Kadro Kur ekranını gönderdi: alttaki "Futbolcu seç" düğmesi ekranın dışında kalıyordu. Kaydırma vardı ama asıl düğmenin ilk bakışta görünmemesi kabul edilemez.
- **Yeniden üretme.** Emülatör telefonun ölçüsüne ayarlandı (1080×2340, yoğunluk 440; yaklaşık 393×851 birim). Sekiz oyun bota karşı tek tek açıldı. Taşanlar: Kadro Kur (düğme yaklaşık 50 birim dışarıda) ve Zincir (düğmenin alt kenarı kesik). Kart Düellosu, Hangisi Yüksek, Açık Artırma, İlk 10 ve Kariyer Yolu sığıyor; XOX bu turda görülmedi.
- **Kadro Kur.** Kadro tahtalarının yüksekliği sabit bir orandan değil, kalan alandan hesaplanıyor: `Screen` görünen alanın yüksekliğini bildiriyor (`onContentHeight`), üst ve alt bölümler ölçülüyor, tahtalara kalan yer veriliyor ve yuva boyutu ondan çıkıyor (40–60 birim; `features/draft/board-size.ts`). 800 birimden kısa ekranlarda bölümler arası boşluk 12'den 8'e iniyor; kulüp kartı biraz küçüldü; durum satırı tek satıra sığacak şekilde küçülüyor (iki satıra taşınca düğmeyi aşağı itiyordu).
- **Zincir.** Son halkanın kartı, içerik ekrana sığmıyorsa küçülüyor (en az 112 birim; `components/fit.ts`). Sığıyorsa eski boyutunda kalıyor.
- **İlk denemem yanlıştı.** Tahtaya "kalan yeri doldur" kuralı vermek kaydırılabilir alanda işe yaramadı: alan içeriği kadar büyüdüğü için yuvalar en büyük boyuta çıktı ve taşma arttı. Yükseklik bu yüzden açıkça hesaplanıyor.
- **Doğrulama.** Kullanıcının ölçüsünde iki ekranın da düğmesi tamamen görünüyor; dolu yuvalar okunuyor. Varsayılan emülatör ölçüsünde (Pixel 7) ikisi de eskisi gibi. Uygulama 155 test. iOS'ta ve gerçek telefonda görülmedi.

### iOS yapı 9 ve bu bilgisayarda derlenen Android sürüm kodu 16 (12 Ekim 2026)

- Kullanıcı sığmama düzeltmesiyle birlikte iki derlemeyi onayladı.
- **iOS yapı 9** Expo'da derlendi, App Store Connect'e yüklendi ve işlendi (VALID).
- **Android Expo'da derlenemedi.** Hesap bu ayki ücretsiz Android derleme hakkını doldurmuş (1 Kasım'da sıfırlanıyor). Başarısız iki deneme yine de Expo'daki sürüm sayacını artırdı (15 → 17); bir sonraki Expo derlemesi 18 olur. Kullanıcıya üç yol soruldu ve "bu bilgisayarda derle" seçildi.
- **Yerel derleme.** `expo prebuild` ile yerel proje üretildi, sürüm kodu 16 yapıldı, `gradlew bundleRelease` çalıştırıldı. İlk tur 19 dakika sürdü (Gradle, SDK ve NDK indirmeleri dahil) ve Windows'ta sorunsuz bitti. Kullanıcı yükleme anahtarını Expo'dan `eas credentials` ile indirdi; parmak izi Play'e kayıtlı olanla aynı (SHA-1 `95:00:D2:E4…8B:10`). İkinci tur paketi bu anahtarla imzaladı (1 dakika). Şifreler komut satırına yazılmadan, dosyadan okunup Gradle'a ortam değişkeniyle verildi.
- **Karşılaştırma.** Yerel paket Expo'nun derlediği sürüm kodu 15 ile aynı yapıda: aynı imza sertifikası, sürüm kodu dışında aynı bildirim dosyası, aynı 1.825 dosya, aynı sunucu adresi, veri sürümü, Firebase ve AdMob ayarları. Fark: uygulama kodu 3,4 KB büyük (düzeltme) ve hata ayıklama sembolleri.
- **Deneme.** Paket emülatöre kuruldu (kullanıcının ekran ölçüsü, canlı sunucu): Kadro Kur ve Zincir'de düğmeler tamamen görünüyor, bot maçları açılıyor.
- **Yerler.** Paket `data/build/store/submission/google-play/challengegoal-1.0.0-16.aab`. Anahtar dosyaları depo dışındaki gizli klasöre taşındı (`android-credentials.json`, `android-upload-keystore.jks`). Aynı işi tek komutla yapan betik: `python deploy/android_local_build.py <sürüm kodu>`.

### Yeni verinin yayımlanması ve mağaza durumu (12 Ekim 2026, akşam)

- **App Store.** Kullanıcı başvuruyu geri çekip yapı 9 ile yeniden gönderdi. İlk gönderimde dört gol paketi başvuruya girmemişti (App Store Connect API'sinde paketler "Ready to Submit", başvuru 1 öğe); ilk paketler sürümle birlikte incelenmek zorunda olduğu için kullanıcı yeniden çekip paketleri ekledi. Son durum API'den doğrulandı: 5 öğe, yapı 9 ve dört paket "Waiting for Review", yayın şekli elle.
- **Veri yayını.** Canlı veritabanı yedeklendi, o an maç yoktu, yeni verideki 7.030 portrenin hepsinin sunucuda olduğu kontrol edildi. `sh deploy/deploy.sh data` ile veri sürümü `20261012143758` yayımlandı. `/v1/version` yeni sürümü veriyor, yeni dosya indirilebiliyor (sıkıştırılmış 9,1 MB), eski dosya 404, günün bulmacası cevap veriyor, günlükte hata yok.
- **Etkisi.** iOS yapı 9 ve Android sürüm kodu 16 kendi içlerindeki veriyle açılır, indirme gerekmez. İndirme özelliği olan ama eski veriyle kurulmuş bir derleme yok. İndirme özelliği olmayan eski deneme kurulumları (iOS yapı 7 ve öncesi, Android 14 ve öncesi) zorunlu güncelleme ekranını görür.
- **Görülmeyen.** Veri indirme iPhone'da hiç çalışmadı. Sunucu kayıtlarında yapı 9'un bağlantısı yoktu; yapı 8'le yapılan kurulumda eski veri dosyası telefonda kaldığı için indirme tetiklenmedi. Kullanıcıya şimdi denemesi önerildi; denemeden yayımlamayı seçti. iPhone'da indirme ilk kez bir sonraki veri güncellemesinde çalışacak; ondan önce bir iPhone'da denenmeli (sunucu bir süreliğine farklı bir veri sürümüne alınarak ya da ayrı bir deneme sunucusuyla).
- **Play.** Onaylanmış sürüm kodu 12 yayınlanmadı; yerine yerel derlenen 16 yüklenecek (`data/build/store/submission/google-play/challengegoal-1.0.0-16.aab`). Betikle ikinci kez derlenen paket ilkiyle bayt bayt aynı içerikte çıktı.

### Sitenin 3B sahneyle yeniden kurulması (12 Ekim 2026)

- Kullanıcı sitenin three.js kullanarak uygulamayı çok daha iyi tanıtmasını istedi.
- **Yapı.** Altı dildeki ana sayfa elle yazılmış altı ayrı dosyaydı. Metinler `deploy/site-src/texts.json` içine çıkarıldı, sayfa tek şablondan üretilir oldu (`deploy/build_site.py`); yeni bölüm eklemek artık altı dosyayı elle değiştirmeyi gerektirmiyor. three.js ve esbuild geliştirme bağımlılığı olarak eklendi.
- **Sahne.** Başlığın yanında dönen 3B top, çevresinde oyundaki kartlarla aynı görünümde futbolcu kartları; "Uygulamanın içinden" bölümünde gerçek ekran görüntülerini gösteren, başlık seçilince dönen 3B telefon. Görseller uygulamadan: portreler yayımlanan çizimler, ekranlar mağaza için alınan ham görüntüler.
- **Vurgu.** "Zorunlu reklam yok" hem başlığın üstünde rozet hem de sayıların altında ayrı bir bant.
- **Görerek bulunan hatalar.** Kartlar başlığın üstüne biniyordu (yörünge kutuya göre ölçeklendi). Dar ekranda başlık listesi telefonun altında kalıyor, dokunulan ekran görünmüyordu (başlıklar telefonun üstünde küçük düğmelere çevrildi). Yine dar ekranda telefon hiç çizilmiyordu: kutu dikey esnek düzende içeriği kadar daralıp sıfır genişliğe düşüyordu. Yazılı "hareketi durdur" düğmesi telefonda mağaza düğmesini kapatıyordu (yuvarlak simge düğmesi oldu).
- **Erişilebilirlik.** "Hareketi azalt" ayarında sahne durağan; hareketi durduran düğme her zaman var; WebGL yoksa logo ve düz ekran görüntüsü gösterilir.
- **Görsel kaynakları.** Liste 17 fotoğraftan 46'ya çıktı: 3B kartlardaki ve ekran görüntülerinde yüzü görünen futbolcuların hepsi sayılıyor. Çizimi olmayan iki futbolcu (Tarık Hodžić, Matteo Darmian) ekran görüntüsünde yüzsüz göründüğü için listede yok.
- **Görülmeyen.** Sahne gerçek telefonda denenmedi. Dört yeni dilin sayfasında telefon İngilizce ekranları gösteriyor.

### App Store'un ikinci reddi: izleme izni ve kulüp çağrışımı (16 Ekim 2026)

- Apple yapı 9'u iki gerekçeyle geri çevirdi. **2.1:** İnceleyen kişi iOS 27'de izleme izni penceresini görememiş; pencere açılışta değil Gol mağazası ilk açıldığında çıkıyor (Google'ın rıza aracı gösteriyor). Apple ya pencerenin çıktığını gösteren gerçek cihaz kaydı ya da gizlilik beyanından izlemenin kaldırılmasını istedi. **4.1(a):** Mağaza bilgileri izinsiz olarak gerçek takımları ya da ligleri andırıyor.
- **Karar.** Kullanıcı yeni derleme çıkarmadan çözmeyi seçti. AdMob'daki IDFA mesajı yayımlı ve iOS uygulamasına bağlı. Kullanıcı iPhone'da yapı 9 ile sıfırdan kurulumdan başlayan bir kayıt aldı: misafir girişi, Gol mağazası, Google'ın rıza formu, iOS izleme penceresi, ardından "reklam yok (no-fill)". Kayıt kare kare incelendi; Apple'ın istediği üç şey de görünüyor. Kaydın orijinal kalitede yüklenmesi önerildi (WhatsApp kopyası 384×848).
- **4.1(a) için.** Kullanıcı yalnızca App Store sayfasının değişmesini seçti; Google Play'deki onaylı sayfa aynı kaldı. App Store açıklamasından "Süper Lig ve Avrupa'nın beş büyük ligi" cümlesi ve "kulüp armaları özgün çizimlerdir" ifadesi çıkarıldı (altı dil); anahtar kelimelerden "süper lig", "serie a" ve "ligue 1" çıktı. Beş görselden üçü (Günün Bulmacası: AC Milan, Bayern, Dortmund ve armaları; Zincir: Liverpool; Açık Artırma: Olympique Lyonnais) kulüpsüz ekranlarla değiştirildi: Hangisi Yüksek, tanıtımın "8 oyun" sayfası, arkadaş odası. Yeni görüntüler yerel derlenen sürüm kodu 16 ile emülatörde, canlı sunucuya bağlı ekran hesabıyla alındı. İlk 10 denendi ama gelen iki liste de kulüp listesiydi.
- **İnceleme notu.** İzleme penceresinin nerede çıktığını anlatan satır genişletildi (3.929 karakter, sınır 4.000).
- **Dikkat.** Emülatörde giriş formuna yazarken klavye açılınca alanlar yukarı kaydı; ikinci alana eski koordinatla dokunulunca şifre e-posta alanına yazıldı ve arayüz dökümüyle bu çalışmanın çıktısına düştü. Ekran hesabının (`ekran@challengegoal.app`) şifresinin değiştirilmesi önerildi.

### App Store'un üçüncü dönüşü: iPad'de izleme izni (22 Ekim 2026)

- 16 Ekim'deki başvuru yalnızca 2.1 ile döndü: inceleyici iPadOS 27'de izleme izni penceresini bulamadı. 4.1(a) tekrar edilmedi; kulüpsüz görseller ve metin yetti.
- **Neden.** Pencereyi Google'ın rıza aracı (UMP) gösteriyordu ve yalnızca Gol mağazası ilk açıldığında çıkıyordu. Kullanıcının Türkiye'de aldığı kayıtta önce Google'ın rıza formu, ardından pencere çıkmıştı; inceleyicinin bulunduğu bölgede (büyük olasılıkla ABD) rıza formu yok ve pencere tamamen AdMob'un IDFA mesajına bağlı. Bunun orada çalıştığı hiç doğrulanmadı. İki inceleyici de pencereyi açılışta aradı.
- **Karar.** Kullanıcı yeni yapıyı seçti. Uygulama artık izni iOS'ta ilk ekran açılınca kendisi istiyor (`expo-tracking-transparency`, `ads/use-tracking-request.ts`); izin daha önce sorulduysa bir şey göstermiyor. Uygulama etkin değilken sorulursa iOS pencereyi göstermediği için uygulamanın etkin olması bekleniyor. Reklam aracı hâlâ yalnızca Gol mağazasında ve puan korumada, rıza akışından sonra başlıyor. Android'de değişiklik yok.
- **Denetim.** Tip denetimi, lint, 155 uygulama testi ve iOS paketlemesi geçti; `expo config` izin metninin değişmediğini gösterdi (paketin kendi eklentisi eklenmedi, yoksa varsayılan İngilizce metin bizimkinin yerine geçerdi). Pencerenin kendisi ancak iPhone'da TestFlight ile görülebilir.
- **İnceleme notu.** İzleme satırı "ilk açılışta, reklam aracı başlamadan önce" olarak değiştirildi.
- **Yapı 12.** İlk iki derleme denemesi yükleme sırasında kesildi: arşiv 1,1 GB çıkıyordu. EAS CLI Windows'ta alt klasörlerdeki `.gitignore` kurallarını uygulamıyor; `app/.gitignore` içindeki `/android` atlandığı için 12 Ekim'deki yerel Android derlemesinin 3,3 GB'lık klasörü arşive giriyordu. Depo kökündeki `.easignore` bütün kuralları kökten yazıyor; arşiv 30,6 MB'a indi. Kesilen denemeler EAS'ın uzak sayacını ilerlettiği için yapı numarası 12 oldu (10 ve 11 kullanılmadı). Yapı derlendi ve App Store Connect'e gönderildi.

### Paylaşımlı Caddy: diğer projelerin site blokları ayrı dosyalarda (27 Ekim 2026)

- **Sorun.** `deploy/deploy.sh` her dağıtımda sunucudaki `Caddyfile`'ı depodaki kopyayla eziyordu. Aynı Caddy, Derin & Deniz sitesini (12 Ekim'den beri) ve BikeApp API'sini (27 Ekim'den beri) de sunuyor; iki projenin blokları depoda olmadığı için bir sonraki ChallengeGoal dağıtımı ikisini de yayından düşürecekti. BikeApp kurulurken fark edildi.
- **Çözüm.** `Caddyfile` sonuna `import /etc/caddy/sites/*.caddy` eklendi; `compose.yaml` `./sites` klasörünü Caddy'ye salt okunur bağlıyor, `deploy.sh` klasörü oluşturuyor. Diğer projeler kendi dosyalarını bu klasöre yazıp Caddy'yi yeniliyor. Yapılandırma klasör boşken de geçerli (Caddy yalnızca "No files matching import glob pattern" uyarısı veriyor); iki durum da tek kullanımlık bir Caddy kapsayıcısında doğrulandı.
- **Geçiş.** Tam dağıtım çalıştırılmadı, çünkü API'yi de yeniden derlerdi. Sunucuya yalnızca yeni `Caddyfile` ve `compose.yaml` kopyalandı (ikisi de geçişten önce depodakiyle aynıydı) ve `docker compose up -d caddy` ile yalnız Caddy yeniden oluşturuldu. Kesinti 4 saniye sürdü; sertifikalar `caddy-data` biriminde durduğu için yeniden alınmadı. Eski dosyaların yedekleri `/opt/challengegoal/*.yedek-20261027130956`.
- **Çıkmaz.** İlk denemede hazır olma kontrolü Caddy'nin yönetim adresine (`:2019`) `Host: api.challengegoal.app` başlığıyla gitti. Yönetim adresi yalnızca `localhost` kabul ettiği için 403 döndü, betik Caddy'yi hazır değil sanıp eski ayarlara geri döndü (iki kısa yeniden başlatma). Kontrol, sitelere sunucunun kendisinden `curl --resolve` ile HTTPS isteği atacak şekilde değiştirildi.
- **Tek dosya bağlama tuzağı.** `Caddyfile` kapsayıcıya tek dosya olarak bağlı. Dosyayı yeni bir dosyayla değiştiren araçlar (ör. `sed -i`) kapsayıcının gördüğü kopyayı güncellemez; elle düzenlemede `cat yeni > Caddyfile` kullanılmalı. `sites/` klasör olarak bağlı olduğu için orada bu sorun yok.

### Yayın ve sitedeki mağaza bağlantıları (28 Ekim 2026)

- App Store Connect API'sine göre 1.0.0 (yapı 12) "Ready for Sale"; 175 bölgede bugün satışa açıldı (biri işleniyor). Apple'ın katalog araması uygulamayı ilk saatlerde göstermedi; bu yayından sonraki olağan gecikme.
- Google Play sayfası yayında. İlk kontrolde 404 görüldü, ama sebep tarayıcı kimliği olmayan istekti; tarayıcı kimliğiyle 200 dönüyor.
- Sitedeki "Yakında" düğmeleri altı dilde "Ücretsiz indir" bağlantılarına, SSS'deki "yakında olacak" cevabı indirme cümlesine çevrildi; iPhone'da Safari uygulama şeridi eklendi. Site yayımlandı, altı sayfada bağlantılar doğrulandı.
- Tanıtım videoları ve görseli (`data/build/promo/`) iki mağazayı da gösterdiği için değişmeden kullanılabiliyor.

### Soru-cevap tanıtım videoları (28 Ekim 2026)

- Kullanıcı sosyal medyada paylaşılmaya ve kaydırılmadan izlenmeye uygun videolar istedi ve çerçeveyi gösterdi: S.T.O.P. (Sürpriz, Gerilim, Sonuç, Paylaşım). Soru-cevap setini ve her videoda "bütün oyunları arkadaşınla da oynayabilirsin" mesajını seçti.
- Mevcut tanıtım üretecine üç kurgu ve bir ortak arkadaş sahnesi eklendi (XOX, Hangisi Yüksek, İlk 10). Yeni stiller `promo.html` sonunda `.q-*` sınıflarında; sahneler `promo.js` içinde `qgrid`, `qhigher`, `qtop`, `friend`.
- Veri `football.db`'den çekildi ve tek tek kontrol edildi. İlk 10 için Türkiye listesi denendi ama içinde tanınmayan eski amatör golcüler vardı (örneğin Resul Yörük 382 gol); güvenilir görünen Fransa listesi seçildi.
- Görerek bulunan hatalar: geri sayım 8 saniyeyken yazı "10 SANİYEN VAR" diyordu (düzeltildi); uzun başlık satırı bütün başlığı küçültüyordu (satırlar kısaltıldı); Hangisi Yüksek'te adım etiketi başlıkla üst üste biniyordu ve içerik üst yarıda kalmıştı (aşağı alındı).
- Üretim sırasında Bash heredoc'u ters tırnaklı JavaScript'i ayrıştıramadı; yamalar dosyaya yazılıp çalıştırıldı.

### Soru-cevap videolarının düzeltilmesi (29 Ekim 2026)

- Kullanıcı Hangisi Yüksek videosunda Hakan Şükür'ün geçmesini istemedi (bir terör örgütüne üyelikten ülke dışına çıkarılmış biri). Soru Cenk Tosun–Burak Yılmaz çiftiyle değiştirildi. Tanıtım üreteci yalnızca bu soruda adı kullanıyordu; oyunun verisi ve eski belgeler (veri ve portre notları) aynen duruyor.
- Metinler humanizer kurallarına göre sadeleştirildi (blader/humanizer ve Türkçe sinyal tablosu; skill başka bir projede kurulu, bu projede listede yoktu, kurallar elle uygulandı). Değişenler: iki nokta ile kurulan etiketler ("BİR CEVAP: ZİDANE" yerine "ZİDANE DA OLUR"), sahne açan ya da hazır kalıp cümleler ("KAÇ DOĞRU?" yerine "KAÇ TANE BİLDİN?", "Bilemeyecek arkadaşına gönder." yerine "Arkadaşına at, bakalım bilecek mi."), "8 oyunun hepsini" yerine "Her oyunu". Açıklamalar baştan, kısa cümlelerle yazıldı: iki nokta üstüste, "ve 7 oyun daha" listesi ve çoklu emoji kalktı, "ücretsiz" yerine "indirmesi ücretsiz" denildi (uygulama içi satın alma var).
- `data/build/promo/` türe göre klasörlere ayrıldı ve üreteç artık oraya yazıyor.
- Üç video yeniden üretildi.

### "Say bakalım" soru-cevap videosu (29 Ekim 2026)

- Kullanıcı Açık Artırma için 20 saniyelik bir video istedi. İlk sürüm düz bir soruydu ("Barcelona'da oynamış 5 Brezilyalı say", 5 saniye, sonra cevaplar). Kullanıcı beğenmedi: 5 saniyede 5 isim saymak gerçekçi değil (oyunda sayma süresi 10 saniye artı isim başına 7 saniye) ve videoda arkadaşla ya da online rakiple rekabet görünmüyordu.
- Kullanıcıya üretimden önce seçenekli sorular soruldu, senaryo onaylandı. Seçimler: iki telefon karşı karşıya, maç online rakiple geçer ve sonda arkadaş sahnesi gelir, blöfü SEN yaparsın ve rakip yakalar, ölçüt Fenerbahçe × Brezilya, rakip uygulamadaki gibi bir kullanıcı adıyla görünür (kerem1907, "gerçek oyuncu" denmez), hafif atışma balonları, 20–25 saniye.
- Sahne (`qauction`, 15,5 sn): SEN 4, kerem1907 5, SEN 6 ("6 sayarım 😎"); kerem "SAY BAKALIM!" der. SEN'in saati 52'den (10 + 7 × 6) hızlandırılmış akar; Alex, Roberto Carlos, Talisca doğru, Zico yanlış (kerem: "Zico hocaydı 😂"; Zico Fenerbahçe'de teknik direktördü, veride oyuncu olarak geçmez), Fred ve Ederson doğru; "Luiz Gu…" yazarken süre biter. 5/6, "BLÖF YAKALANDI!", sonra "6. İSMİ SEN YAZ 👇". Ardından `friend` ve `finale`; toplam 24,2 sn.
- İsimler `football.db`'de Fenerbahçe × Brezilya kayıtlarından ve yıllarıyla kontrol edildi. Çift vatandaşlığı tartışma çıkarabilecek isimler (Mehmet Aurélio, Mert Nobre) kullanılmadı. Veride şüpheli kayıtlar da var (örneğin Fenerbahçe × Brezilya'da Şilili Claudio Maldonado, Barcelona'da Gabriel Jesus).
- Geri sayım yardımcısı hız (`rate`) ve kırmızıya dönme eşiği (`urgent`) aldı; `--negative` renk değişkeni eklendi.

### Kart Düellosu tanıtım videosu (30 Ekim 2026)

- Kullanıcı Kart Düellosu için 20–30 saniyelik, sonuna kadar izlenecek bir video istedi. Seçenekli sorularla kurgu seçildi: son kartta ters köşe, "Süper Lig tarihindeki yabancılar" konsepti, galibiyet ve ardından arkadaş çağrısı. Kullanıcı süre için şunu ekledi: 30 saniyeyi geçmesin ama oyun net anlaşılsın, önceki videodaki gibi her şey hızla geçip gitmesin.
- Önizlemede seçimin son turda gösterilmesi oyunun kuralına uymuyordu (7 kart, 7 tur; son turda elde tek kart kalır). Seçim 6. tura alındı: gol sorusunda Drogba oynanır, son tura genç Osimhen saklanmıştır ve soru yaş çıkar.
- Değerler `football.db`'den: Drogba 302 gol, Sneijder 117, Eto'o 368 gol ve 1981, Osimhen 1998. Kartlardaki herkes Süper Lig'de oynamış yabancı ve portresi var. Soru metinleri uygulamadaki Kart Düellosu sorularıyla aynı.
- İlk önizlemede kural cümlesi 1,6 saniye kalıyordu; giriş uzatıldı. Diğer videolardaki "Değerler uygulamanın verisine göredir" notu eklendi.

### Faz 2: tek ekranlık ana ekran ve sade metinler (29 Ekim 2026)

- **Karar.** Kullanıcı ana ekranda oyunların yeterince öne çıkmadığını ve kaydırmanın kafa karıştırdığını söyledi, Three.js'i sordu. Bütün sorular seçenekleriyle ve telefon maketleriyle bir karar sayfasında gösterildi (Skia kartı, Three.js ile gerçek 3B top ve 3B lobi demoları dahil). Seçimler `is-plani.md` Adım 11'de.
- **Ana ekran.** Eski düzen (büyük başlık, yana kayan küçük oyun düğmeleri, zorluk satırı, üç büyük mod kartı) kalktı. Yerine üst satır, kutucuklar, sekiz oyunun tam ekran sayfaları (Skia sahnesi, ad, kural, puan), sayfa noktaları ve tek OYNA düğmesi geldi. OYNA alttan bir maç penceresi açar: zorluk ve üç maç türü. Kullanılmayan `titleLead`, `titleAccent*` ve `home.game` anahtarları altı dilden silindi; `play`, `matchType`, `swipeHint`, `close` eklendi.
- **Sahneler.** Her oyuna metin içermeyen, kendi döngüsünü oynayan bir Skia sahnesi çizildi (ayrıntı `tasarim-dili.md`). Yalnızca görünen sayfanın sahnesi döner; "hareketi azalt" açıksa hiçbiri dönmez.
- **iOS gölgesi.** Kullanıcı iOS'taki gölge sorununu hatırlattı. Mod kartı, OYNA düğmesi, skor paneli ve oyuncu kartı katman gölgesini arka planı olmayan görünümlerde kullanıyordu; iOS gölgeyi yazı ve portre şekillerinden de hesaplıyor, kazanan kartın nabzında her karede yeniden çiziyordu. Işımalar Skia'ya taşındı (`MetalPlate` `glow`, kartta ayrı ışıma tuvali). Android'de bu ışımalar artık ilk kez görünüyor.
- **Metinler.** Türkçe ve İngilizce metinler humanizer kurallarıyla iki ayrı ajana verildi; anahtar, sıra ve yer tutucuları koruyan, noktalı virgül ve uzun tireyi yasaklayan, uzamayı sınırlayan bir denetim betiğiyle doğrulandı. Türkçede 23 metin değişti: 14 noktalı virgülün hepsi, oyun kurallarındaki "siz" hitabı, iki noktayla sahne kurma, slogan üçlemesi, iki dil bilgisi hatası (`chain.scope`, `rare.rule`). İngilizcede 20 metin. "Say bakalım", "Prove it", mod adları ve yasal metinlerin içeriği değişmedi.
- **Emülatörde bulunanlar.** Maç penceresi Modal olarak açılınca Android'de alttan yaklaşık 78 dp kısa kalıyordu; pencere ekranın üst katmanına taşındı, kapanış animasyonu da böylece çalıştı. Pencere açılıp kapanınca sayfa noktalarının vurgusu kayboluyordu (animasyon eski sayfa genişliğiyle hesaplanıyordu); noktalar ve sayfalar kaydırma olayında hesaplanan sayfa konumuna bağlandı.
- **Ortam.** `sportapps` emülatörü kullanıcının başka bir uygulaması için açıktı; ChallengeGoal için ayrı bir sanal cihaz (`challengegoal`, 5560 kapısı) kuruldu. Expo Go yerel ağ adresinden paketi indirirken takıldı; `adb reverse` ile 8082 ve 4000 kapıları yönlendirilip `exp://127.0.0.1:8082` açılınca düzeldi.

### Faz 2: gol kullanımı, emojiler ve rövanş (30 Ekim 2026)

- **İstek.** Kullanıcı gollerin az kullanıldığını söyledi: XOX'ta joker klavyenin altında kalıyor, süre uzatma göze çarpmıyor, puan korumanın görünürlüğü şüpheli, fiyatların doğru olup olmadığından emin değil. Maç içi kendimize has komik emojiler ve aynı kişiyle rövanş istedi.
- **Ölçüm.** Canlı yönetim panelinden: 56 hesap, 339 maç, 45 joker (135 gol). Dağıtılan bedava gol 1.010, cüzdanlarda bekleyen 1.765 gol (kişi başı ~31, yani 10 joker). Koddan: 9 oyunun 7'sinde joker, oyuncu isim yazarken ekranda değildi (XOX'ta pencerenin altında klavyenin arkasında, altı oyunda pencerenin tamamen arkasında). Sonuç: fiyat değil görünürlük sorunu. Paket başına joker fiyatı ₺4,00 ile ₺2,00 arası; joker 3 gol, reklam 2 gol olduğu için bir joker 1,5 reklam ediyordu.
- **Kararlar.** Kullanıcı seçenekli sorularla seçti: reklam 3 gol, puan koruma golle de (5 gol), emoji içeriği maskot ve futbol anları, rövanş hep puanlı ve arkadaş maçı da puanlı. Ayrıntı `is-plani.md` Adım 11'de.
- **Sunucu.** Protokol sürümü değiştirilmedi; yeni uygulama selamlamada özelliklerini bildirir, eski uygulamalar etkilenmez. Lobiye rövanş penceresi, emoji iletimi (bekleme süresi, maç sınırı), gizli botun rövanş ve emoji davranışı, `RANKED_ROOMS` ayarı eklendi. Puan koruma tek bir yardımcıya toplandı; eskiden aynı maç ikinci kez korunmaya çalışılınca birincil anahtar hatası işlemi düşürüyordu, artık sessizce yok sayılıyor. Yeni testler: golle koruma, puanlı arkadaş odası, rövanş kabulü, geri çekme ve süre dolması, eski uygulamaya teklif gitmemesi, gizli botun kabul ve reddi, emoji iletimi ve bekleme süresi, botun emoji cevabı, mesaj ayrıştırma (294 sunucu testi).
- **Emoji çizimleri.** On iki emoji Skia ile çizildi ve canlandırıldı (ayrı bir ajan, 1.700 satır). Ajan çizimleri emülatör yerine CanvasKit ile başsız render edip yedi anda karelerle denetledi; üç düzeltme yaptı (kurtarışta topun eldivenin önüne alınması, alkışta eldivenlerin ağzın altına inmesi, şokta kaşlara beyaz çizgi). Üç yeni ses `data/branding/sounds.py` ile üretildi.
- **Emülatörde bulunanlar.** Emoji düğmesi önce sağ altta XOX ızgarasının son hücresinin üstüne biniyordu; dokuz oyunun ortak başlık satırının ortasına taşındı, çıkartmalar da gönderenin skor panelinden fırlıyor. Ek süre düğmesinde aynı görünüme hem giriş animasyonu hem nabız ölçeği verildiği için Reanimated uyarı verdi; iki katmana ayrıldı. Koruma kartının sayacı sıfırdan sonra da her saniye yeniden çizim yapıyordu; sıfırda duruyor. Koruma sonrası "Bu oyundaki puanın" satırı eski değerde kalıyordu; güncelleniyor. Rövanş penceresi 20 saniyeydi; kaybeden oyuncu önce koruma kartıyla uğraştığı için 30 saniyeye çıkarıldı ve pencere kapanınca "Yeni rakip" yeniden ana düğme oluyor.
- **Denenenler.** Jokerin arama penceresinin üstünde görünmesi, son saniyelerde "+15 SN" düğmesi ve basınca sürenin uzayıp hakkın düşmesi, golle puan koruma (sunucuda puan geri yazıldı, 5 gol düştü, kayıt defterine `protection`), gizli botun rövanş teklifi ve kabulü (aynı adla yeni maç), teklifin süresinin dolması, emoji gönderme, tepsi, botun nanik cevabı. Reklamlı koruma Expo Go'da reklam modülü olmadığı için denenemedi.
- **Canlıya alma.** Kullanıcı mağazadaki uygulamanın etkilenip etkilenmeyeceğini sordu; etkilenmediği koddan gösterildi (protokol sürümü aynı, yeni mesajlar yalnızca özelliği bildiren uygulamaya gider, eski uygulama reklam ödülünü sunucudan okur, şema değişmedi). Panelde süren maç yokken `deploy.sh` ile güncellendi; kapsayıcı sağlıklı, veri sürümü aynı, yeni uç yerinde.
- **Ortam.** Prettier bu ayarlarla depodaki dosyaları baştan biçimlendiriyor (dosyalar tam biçimli değil); değişiklikler biçimlendirici çalıştırılmadan, çevredeki koda uyacak şekilde yazıldı.

### Zincir'de lig dışı kulüpler: bağlantı ligleri (30 Ekim 2026)

- **Şikâyet.** Bir oyuncu Zincir'de Talisca'dan sonra Ronaldo'yu yazdı, ikisi de Al-Nassr'da oynadığı hâlde kabul edilmedi.
- **Neden.** Veri hattı yalnızca altı ligin 219 kulübünü alıyordu; Talisca'nın veritabanındaki kulüpleri Fenerbahçe ve Beşiktaş, Cristiano Ronaldo'nunkiler Real Madrid, Juventus ve Manchester United'dı. Ham Transfermarkt verisinde ikisinin de Al-Nassr transferi duruyordu. Aynı sorun Benfica, Porto, Ajax, Suudi ve Amerikan kulüpleri üzerinden kurulan her bağlantıda vardı.
- **Karar.** Kullanıcı seçenekli soruda dünyadaki bütün kulüpler yerine "seçilmiş ek ligler"i seçti (arma çizilebilsin diye). Ligler, veritabanındaki oyuncularla bağlantı sayısına ve tanınmış oyuncu sayısına göre seçildi: Portekiz, Hollanda, Belçika, Yunanistan, Brezilya, İskoçya, İsviçre, MLS, Arjantin, Rusya, Suudi Arabistan, Ukrayna, Avusturya.
- **Tasarım.** Bu ligleri ana listeye eklemek o liglerde oynamış binlerce yeni oyuncuyu da getirirdi. Onun yerine "bağlantı ligi" rolü eklendi: oyuncu evreni değişmez, yalnızca var olan oyuncuların bu kulüplerdeki kayıtları eklenir. Kulübü konu olarak seçen modlar (XOX başlıkları, Kadro Kur, Kart Düellosu konseptleri, İlk 10) ana liglerle sınırlandı; bu kulüplerin kadrosu veritabanında eksik olduğu için "Benfica'da en çok gol atan 10 futbolcu" gibi bir liste yanıltıcı olurdu. Kart Düellosu'nun "yurt dışında oynamış Türkler" konsepti bu eklemeyle daha doğru hâle geldi.
- **Sonuç** (veri sürümü `20261030162029`). 344 yeni kulüp, 30.433 yeni oyuncu–kulüp kaydı. Izgaralar ve bilinirlik puanları bire bir aynı, eski kayıtların hiçbiri silinmedi. Uygulama veritabanında bir oyuncu daha var (Mohamed Guindo: ana lig kaydı söylenti diye atıldığı için daha önce yoktu, şimdi Belçika kayıtlarıyla geliyor). Kariyer Yolu'nun Türkiye pazarındaki aday havuzu (bilinirlik 40+, en az 3 kulüp) 831'den 1.007'ye çıktı. Uygulama veritabanı 19,6 MB'tan 21,2 MB'a büyüdü. Gerçek veriyle denendi: konu seçen sorguların hepsi yalnızca ana liglerden seçiyor, Talisca–Cristiano Ronaldo iki yönde de Al-Nassr ile bağlanıyor.
- **Ortam.** QLever 502 verdi; hattın Wikidata adresi ortam değişkeniyle değiştirilebilir yapıldı ve derleme resmî servisle tamamlandı. Ana liglerin sorguları değişmediği için önbellekten okundu.
- **Armalar.** 344 kulübün arması ayrı bir ajanla derlendi (kısaltma, desen, renkler).
- **Canlıya alma.** Kullanıcının onayıyla, panelde süren bir Kadro Kur maçının bitmesi beklendi; önce sunucu kodu (`deploy.sh`), sonra veri (`deploy.sh data`) güncellendi. Kapsayıcı sağlıklı, `GET /v1/version` yeni sürümü veriyor, sunucudaki dosya yereldekiyle aynı.
- **Eski uygulama.** Veri şeması değişmediği için mağazadaki uygulama yeni veriyi açılışta indirir ve Al-Nassr bağlantısını kabul eder. Yeni kulüplerin arması onda görünmez, Zincir ekranında da eski kural metni ("Süper Lig ya da beş büyük lig") kalır; yeni sürümde metin ligleri sayıyor.

### Mağaza görünürlüğü ve 1.1.0 (31 Ekim 2026)

- **Tetik.** Bir ASO aracından otomatik tanıtım postası geldi ("Congrats on launching ChallengeGoal: Futbol Düellosu"). Kullanıcı konuyu önemsediğini söyleyip ne yapılabileceğini sordu. Posta bir anahtar kelime takip uygulamasının reklamıydı; aynı ölçüm Apple'ın açık arama servisiyle yapıldı.
- **Bulgular.** App Store'da ve Google Play'de yalnızca Türkçe sayfa vardı; belgedeki beş dilin metni hiç girilmemişti. Apple'ın listesine göre Türkiye mağazası varsayılan olarak İngilizce (U.K.) kaydı, ek olarak Türkçe kaydı tarıyor. Türkiye App Store'da genel aramalarda sıramız zayıftı ("futbol bilgi" 66, "futbol quiz" 105, "futbol bilgi yarışması" ilk 180'de yok); Google Play'de hiçbirinde ilk 30'da değildik. Canlı anahtar kelimelerde 4.1(a) reddinden sonra çıkarıldığı yazılan "süper lig" duruyordu. App Store'da 2 değerlendirme vardı. Ayrıntılar ve ölçüm tablosu `docs/magaza-metinleri.md` içinde.
- **Kararlar (seçenekli sorularla).** Türkçe ad "ChallengeGoal: Futbol Düellosu" kalsın; altı dil iki mağazaya girilsin; uygulama içi puan isteme penceresi eklenmesin; değişiklikler iki mağazada da bugün yapılsın. App Store'da ad, alt başlık, anahtar kelime ve yeni dil yalnızca yeni sürümle değişebildiği için kullanıcı iOS ve Android 1.1.0 derlemesini onayladı; Faz 2 (rövanş, tepkiler, büyük süre jokeri, puan koruma kartı, bağlantı ligi armaları) bu sürümle kullanıcılara gidiyor.
- **Metinler.** Türkçe alt başlık "Futbol bilgi yarışması ve XOX", anahtar kelimeler ad ve alt başlıktaki kelimeleri tekrar etmeyecek, Türkçe aramanın ek almış biçimlerini taşıyacak şekilde yeniden yazıldı. İngilizce iki kayıt: U.K. (Türkiye, İngiltere, Almanya'da taranır; anahtar kelimede Türkiye için "futbol") ve U.S. (adı "Soccer Trivia", çünkü ABD'de "football trivia" NFL uygulamalarını getiriyor). Açıklamalara rövanş, tepkiler ve puan koruma eklendi; kulüp sayısı 500'ü geçtiği için "500'den fazla kulüp" yazıldı (uygulama veritabanında 73.289 futbolcu, 563 kulüp). Sürüm notları altı dilde. Hepsi betikle sayıldı: sınırlar içinde, anahtar kelimeler 100 baytın altında, App Store metinlerinde lig adı yok.
- **iOS.** Sürüm 1.1.0 (yapı 13) EAS'ta derlendi ve App Store Connect'e kendiliğinden yüklendi (arşiv 32,3 MB). Sürüm, yedi dil kaydı (Türkçe, İngilizce U.K. ve U.S., Almanca, İspanyolca, Fransızca, İtalyanca), yeni dillere İngilizce ekran görüntüleri ve yalnızca bu sürümün değişikliklerini anlatan inceleme notu API ile girildi. Sürüm elle yayınlanacak şekilde (MANUAL) incelemeye gönderildi: onaydan sonra "Release" düğmesine basılmalı. Faz 2 iPhone'da hiç denenmedi.
- **Android.** Sürüm kodu 17 bu bilgisayarda derlendi (`deploy/android_local_build.py 17`, 18,5 dakika). Pakette canlı sunucu adresi ve Faz 2 kodu doğrulandı. Play'e tek düzenlemede altı dilin sayfası (beş yeni dile İngilizce ekran görüntüleri ve tanıtım görseli), paket ve altı dilde sürüm notlu üretim yayını gönderildi. İlk deneme doğrulamada "The caller does not have permission" ile durdu: sunucunun satın alma doğrulayan hizmet hesabı (`play-server@`) düzenleme hazırlayabiliyor ama yayımlayamıyor. Düzenleme silindi, kullanıcı hesaba geçici olarak üretime yayınlama ve mağaza sayfasını yönetme izinlerini verdi, ikinci deneme gönderildi ve okunarak doğrulandı. Bu hesabın anahtarı sunucuda da durduğu için izinlerin gönderimden sonra geri alınması istendi. Bir sonraki Expo Android derlemesi 18'den başlamalı.
- **Ölçüm.** `deploy/store_rank.mjs` eklendi; aynı aramalar yeni sayfalar yayına girdikten sonra yeniden ölçülecek.

### Kullanıcı bulma ve X asistanı (31 Ekim 2026)

- **Durum.** Kullanıcı yayının ikinci gününde Instagram, X ve TikTok hesapları açtığını, uygulamaya yalnızca 8 kullanıcı geldiğini söyledi. İlk istek, Türkiye'deki popüler futbol hesaplarının paylaşımlarını bulup altlarına otomatik komik yorum yazan bir sistemdi.
- **Kural.** X'in otomasyon kuralları (Nisan 2026) iletişime geçmemiş hesaplara otomatik yanıtı yasaklıyor; yeni bir hesapta bu davranış kısıtlama ya da kapatmayla sonuçlanır. Bu yüzden yalnızca paylaşımı kullanıcının elle yaptığı yollar önerildi. X API'sinin yeni hesaplar için ücretsiz katmanı yok (okuma başına yaklaşık 0,005 dolar, yazma 0,01-0,015 dolar).
- **Kararlar.** Kullanıcı yanıt taslakları ve günlük soru paylaşımlarını Telegram üzerinden istedi. 5 dolarlık API kredisi yerine taslakları kendi Max paketindeki Claude Code'un yazmasını seçti; bot bu yüzden kullanıcının bilgisayarında çalışıyor. Paylaşımları botun kendisinin bulduğu ücretli sürümü ve zamanlı hatırlatmayı istemedi ("şimdilik böyle kalsın"). Günlük soru videolarının otomatik üretilmesini istemedi: videolar her seferinde seçenekli sorularla birlikte üretilecek.
- **Yapılan.** `social/` klasöründe Telegram asistanı (ayrıntılar teknik mimaride). Paylaşım metni X'in anahtarsız gömme servisiyle okunuyor; veritabanından çıkan bilgilerle Claude Code 3 taslak yazıyor (yaklaşık 20 saniye); taslakların altında X'in yanıt penceresini dolu açan düğmeler var. Sabah iki bilgi sorusu, akşam cevapları geliyor. Denemede Talisca–Cristiano Ronaldo paylaşımına Al Nassr'daki takım arkadaşlığını kullanan taslaklar çıktı; kullanıcının ilk gerçek bağlantısına 3 taslak üretildi.
- **Ses ve doğruluk.** Kullanıcı taslakların humanizer kurallarından geçmesini ve sabit bir karakter istedi ("bilgiç ama sevimli" futbol kurdu, küçük harfli X yazımı). Denemelerde üç hata görüldü ve kurallarla kapatıldı: eksik kariyer verisinden çıkan yanlış transfer cümlesi (Talisca'nın Çin dönemi veritabanında yok), cevabı bilinmeyen konuda "biliyorum ama söylemem", uygulamada olmayan bir ödül vaadi. Android'deki X uygulaması yanıt bağlantısındaki `in_reply_to` parametresini yok sayıp yeni paylaşım açtığı için yanıt kopyala-yapıştırla yapılacak hâle getirildi.
- **İptal.** Kullanıcı aynı gece Telegram ve X asistanını beğenmedi ve tamamen iptal etti. Süreç durduruldu, başlangıç kaydı ve yerel durum klasörü (`~/.challengegoal/assistant/`) silindi, `social/` klasörü depodan kaldırıldı (kod git geçmişinde `29148ec`–`10db3bf` arasında duruyor). Telegram botu (@ChallengeGoalTR_bot) ve anahtar dosyası kullanıcıya ait olduğu için silinmedi.
- **Ayrı tespit.** Uygulamadaki iki paylaşım metninde (arkadaş odası kodu, günün bulmacası sonucu) indirme bağlantısı yok; uygulaması olmayan arkadaş nereden indireceğini bilmiyor. Kullanıcıya önerildi, henüz seçilmedi. Bağlantı eklemek yeni derleme ister.

### Kariyer Yolu soru videosu ve Android 1.1.0'ın yayını (31 Ekim 2026)

- **Yayın.** Google Play 1.1.0'ı (sürüm kodu 17) onayladı, kullanıcı yayınladı. App Store'daki 1.1.0 hâlâ "Waiting for Review". Sunucu iki sürümü birlikte destekliyor: Android 1.1.0 ile iPhone 1.0.0 karşılaşınca tepkiler eski uygulamaya iletilmiyor, rövanş teklif edilmiyor, arkadaş odası puansız oynanıyor (kod kontrol edildi).
- **Video isteği.** Kullanıcı yeni özelliklerden bahsetmeyen bir soru videosu istedi. Seçenekli sorularla: Kariyer Yolu, gizli futbolcu Wesley Sneijder (dört aday arasından; adaylar portreli, tanınırlığı orta, kariyeri 4-7 kulüplü ve tartışmasız isimlerdi), izleyici tahmini ve oyunun puan kuralı (5'ten 1'e), kanca "KAÇINCI KULÜPTE BİLECEKSİN?", kapanış öncekiler gibi (arkadaş sahnesi ve ücretsiz indir).
- **Üretim.** `cut=quiz-career` ve `qcareer` sahnesi eklendi; armalar uygulamanın arma tablosundan çiziliyor. Önizlemede kural satırının başlığa değmesi, adın küçük harfli olması ve sağ sütundaki kötü satır kırılmaları düzeltildi. Çıktı `data/build/promo/videos/quiz/challengegoal-tr-quiz-career.mp4` (27,1 sn, 1080×1920, 8 MB), paylaşım metni `captions/challengegoal-tr-quiz-career.txt` (cevabı ele vermesin diye futbolcunun adı geçmiyor).
- **Ayrı tespit.** Uygulamadaki Kariyer Yolu kapsam metni bağlantı liglerinden beri yanlış ("yalnızca Süper Lig ve beş büyük lig" diyor, Ajax gibi kulüpler de görünüyor); 1.2.0 adaylarına yazıldı.
- **Paylaşım önerileri.** Kullanıcı daha çok izlenme için ne yapabileceğini sordu: uygulama içinden düşük sesli popüler müzik (işletme hesabında ticari kütüphane), cevabı vermeyen kapak karesi, ilk saatte yorumlara cevap ve sabitlenmiş yorum, maç günlerine göre akşam saatleri, filigransız dosyayı her platforma ayrı yükleme, "Kariyer Yolu #1" gibi seri, Instagram ortak paylaşımı, hazır profil ve biyografi bağlantısı, TikTok'ta Düet ve Stitch açık.

### Günde üç maç daveti (31 Ekim 2026)

- **İstek.** Kullanıcı gün içinde 2-3 kez oyuncuları oyuna çağıran bildirim istedi. Kararları: günde üç kez (12.30, 18.00, 21.00, sunucunun saat dilimi), bildirimi açık herkese (yakın zamanda oynayan da dahil), mevcut bulmaca, haftalık sonuç, seri ve geri dönüş bildirimlerine ek olarak.
- **Yapım.** Planlayıcıya `invite` türü ve üç yarım saatlik dilim eklendi. Her dilim `notification_log`'a ayrı yazılır (`invite-noon`, `invite-evening`, `invite-night`), böylece on dakikalık kontrol aynı dilimde ikinci kez göndermez. Metin dil başına 12 davetten, gün ve dilim sırasına göre seçilir: aynı gün üç farklı metin gider, dört günde bir döngü tamamlanır. Metinler oyun modlarını uygulamadaki adlarıyla anar.
- **Uygulama.** Bildirim türü bir ekrana bağlı olmadığı için dokununca uygulama açılır; güncelleme gerekmez. Hesap ekranındaki bildirim anahtarının açıklamasına "maç davetleri" eklendi (altı dil); bu metin sonraki derlemeyle çıkar.
- **Doğrulama.** Sunucu 298 test (dördü yeni: dilimler, metin değişimi, cihaz dili, her dilde 12 metin), uygulama 155 test; iki tarafta tür denetimi temiz. 31 Ekim 19.35'te, süren maç yokken canlıya dağıtıldı; ilk davet aynı akşam 21.00'de.

### 1.1.0'ın iki mağazada yayını ve ilk görünürlük ölçümü (31 Ekim 2026)

- **Yayın.** App Store 1.1.0'ı onayladı, sürüm 18.44'te (Türkiye saati) yayına girdi (App Store Connect'te READY_FOR_SALE). Google Play'deki 1.1.0 aynı gün daha önce yayınlanmıştı. Kullanıcı mağaza görünürlüğünün kontrolünü istedi.
- **Sayfalar.** iTunes arama servisinden ve Google Play'in açık sayfalarından okundu: iki mağazada da sürüm 1.1.0, yedi kaydın adı belgedekiyle aynı. App Store'da Türkiye'de 2 değerlendirme (ortalama 5), diğer ülkelerde değerlendirme yok.
- **Sıralar.** Yayından yarım saat sonra App Store Türkiye sıraları 1.0.0 ölçümüyle birebir aynıydı (Apple'ın yeni metinleri taraması birkaç gün sürer). İspanya'da "quiz de fútbol" 51; İngiltere, ABD, Almanya, Fransa ve İtalya aramalarında yoktuk. Google Play'de yalnızca "challengegoal" aramasında 1. sıradayız, adımızdaki "futbol düellosu" dahil diğer aramalarda ilk 30'da değiliz. Ölçüm 2-3 Kasım'da tekrarlanacak; tablo `docs/magaza-metinleri.md` içinde.

### Kullanıcı artırma: maç daveti, App Store etkinliği, kaynak takibi, topluluk metinleri (31 Ekim 2026)

- **Sayılar.** Kullanıcı kullanıcı sayısını artırmak için ne yapılabileceğini sordu. Yönetim panelinin verisi (test ve inceleme hesapları dahil): 65 hesap, son 7 günde 19 yeni, bugün 9 (en iyi gün); bugün 9, bu hafta 21 aktif. Bugünkü 25 maçın 19'u gizli botla; arkadaş odasında toplam 34 maç, bugün hiç yok. Kullanıcıların nereden geldiği ölçülmüyordu.
- **Öneriler.** Etkisine göre: paylaşım metinlerine bağlantı ve arkadaş getirme ödülü (1.2.0, derleme ister), mağazanın ücretsiz araçları (App Store etkinliği, öne çıkarılma başvurusu, kaynak takibi), videolar ve topluluklar, gelenleri tutmak için maç daveti. Kullanıcı maç davetini, mağaza araçlarını ve topluluk metinlerini seçti. Bağlantı ve ödül seçilmedi.
- **Maç daveti.** Süren maç yokken canlıya dağıtıldı. Davet dilimleri yarım saatlik olduğu için kaçan 18.00 daveti geç gönderilmedi.
- **App Store etkinliği.** "Rövanş ve tepkiler geldi" (rozet büyük güncelleme, 1-30 Kasım, 175 ülke, yedi dil) taslak olarak girildi. Görseller uygulamanın tepki çizimlerinden kuruldu: gülen ve kızgın top karşı karşıya, aralarında şimşek, çevrede kırmızı kart ve diğer tepkiler. Yazı, kulüp adı ve arma yok. Oyun içi ekran görüntüleri arka planda arma ve kulüp adı taşıdığı için kullanılmadı.
- **Öne çıkarılma başvurusu.** Apple editörlerine İngilizce başvuru taslak olarak açıldı (1.1.0 güncellemesi, iPhone, yedi dil). Metindeki "oyuncular online karşılaşır" ifadesi gizli botlar yüzünden "sekiz kısa online futbol oyunu" olarak değiştirildi. Kullanıcı ikisinin de gönderilmesini onayladı. Apple etkinlik için uygulamayı açan bir bağlantı istedi; `challengegoal://friend` 1.1.0 paketiyle `challengegoal` emülatöründe denendi ve kullanıldı. Etkinlik 31 Ekim'de incelemeye, başvuru editörlere gitti. Deneme için canlı sunucuda bir misafir hesabı açıldı (bildirim izni verilmedi, günlük ödül alınmadı), uygulama emülatörden silindi.
- **Kaynak takibi.** Site `?k=` etiketini Google Play bağlantısına UTM kaynağı olarak taşıyor; her biyografi ve forum için ayrı etiket. App Store kampanya bağlantısı için ekip sağlayıcı numarası gerekiyor, API'den alınamıyor.
- **Topluluk metinleri.** Kurallar topluluklardan okundu (ayrıntı `docs/topluluk-metinleri.md`). DonanımHaber Android Oyunlar (`[Kendi Projem]`), Technopat Sosyal Oyun Programlama (`[Devlog]`, nasıl yapıldığını anlatan metin) ve Reddit r/superlig (Kariyer Yolu videosu soru olarak, geliştirici olduğu ilk yorumda) için metinler yazıldı. Reddit'in kuralları okunamadı, paylaşmadan önce kontrol edilecek. Ekşi Sözlük yeni hesapla mümkün değil: çaylak entry'leri görünmüyor, başlık açmak için 6 ay ve 100 entry gerekiyor.

### Rakip analizi, mod karar sayfası ve Zincir soru videosu (1 Kasım 2026)

- **Rakip analizi.** Kullanıcı playfootball.games ve fcquiz.app'i inceletti, bazı modlarımızı zayıf buluyordu. Sunucudaki maç kayıtları (8 Ekim–1 Kasım, geliştirici hesapları hariç) bunu doğruladı: İlk 10'da maçların %65'i, Kariyer Yolu'nda %32'si yarıda bırakılıyor, en kolay bota karşı bile İlk 10'da 27 maçın hiçbiri kazanılmamış. Zorluğun kaynağı cevap kümesinin darlığı (Zincir ve Kadro Kur'da çok sayıda doğru cevap var, İlk 10'da 10, Kariyer Yolu'nda 1). Oyunculardan gelen şikâyet de "oyunlar çok zor, Hangisi Yüksek gibi şıklı oyunlar daha iyi olur".
- **Karar sayfası.** Kullanıcı kodlamadan önce bütün değişikliklerin artifact olarak sorulmasını istedi. 17 kararlık sayfa yayımlandı (dört zayıf modun kolaylaştırılması, Kolay seviyede şıklar, bot taban seviyesi, Tombala ve Gizli Futbolcu modları). Kullanıcının seçimleri bekleniyor, bu konuda henüz kod yazılmadı. Örnekleri hazırlarken bulunan veri sorunları: 1990 öncesi kayıt eksikliği (Galatasaray gol listesinde Metin Oktay yok), Ümit Karan'ın Almanya uyruklu görünmesi, Bobô'nun Beşiktaş golleri olduğu halde Beşiktaş yıllarının kayıtlı olmaması.
- **Video isteği.** Beşiktaş ve Trabzonspor'un aynı gün maçı olduğu için (Trabzonspor–Gaziantep FK, Kasımpaşa–Beşiktaş) bu iki takımın yer aldığı, Kariyer Yolu'ndan farklı bir oyun tarzında soru videosu istendi. Seçenekli sorularla: Zincir (bu modla ilk soru videosu), "rakip takılır, sen bitir" akışı, maça değinmeyen zamansız kanca "ZİNCİRİ SEN TAMAMLA", Beşiktaşlı rakip adı (kartal1903), zincir Salah → Fatih Tekke → Burak Yılmaz → Vlahović. Salah ile Fabinho'nun Ağustos 2026'da Trabzonspor'a, Vlahović'in Beşiktaş'a geçtiği haberlerden doğrulandı.
- **Üretim.** `cut=quiz-chain` ve `qchain` sahnesi eklendi. Önizlemede başlığın kural satırına değmesi, sondaki yazıların sıkışması ve "SÜRE DOLDU!" damgasının Vlahović kartını örtmesi düzeltildi. Çıktı `data/build/promo/videos/quiz/challengegoal-tr-quiz-chain.mp4`, paylaşım metni `captions/challengegoal-tr-quiz-chain.txt`. Maç günü yalnızca paylaşım metninin ilk cümlesinde geçiyor, video başka gün de kullanılabilir.

### Yönetim panelinde üyeler sekmesi (1 Kasım 2026)

- **İstek.** Kullanıcı yönetim panelinde üye listesi ve her üyenin ne kadar oynadığı gibi ayrıntıları gösteren bir sayfa istedi. Seçenekli sorularla: panelde yeni sekme, misafirler dahil süzgeçli liste, ayrıntıda oyun geçmişi, bağlılık, cihaz ve giriş, gol ve satın almanın hepsi, test hesapları panelden işaretlenip varsayılan olarak gizlensin.
- **Yapılan.** `GET /v1/admin/members`, `GET /v1/admin/members/:id`, `PUT /v1/admin/members/:id/test` uçları, `test_accounts` tablosu (göç 17) ve panelde "Üyeler" sekmesi. Sunucuda bot dışında 96 hesap olduğu için liste tek seferde geliyor; arama, süzgeç ve sıralama tarayıcıda.
- **Doğrulama.** Sunucu testleri (302) geçti; yerel geliştirme veritabanının kopyasıyla panel başsız Chrome'da açıldı, liste, sıralama, ayrıntı penceresi ve test işareti denendi, telefon genişliğinde tablo kutunun içinde kayıyor.
- **Bilinen sınır.** Cihaz ve dil yalnızca bildirim izninden ya da satın almadan biliniyor; bildirime izin vermeyen misafirin telefonu görünmez. Genel sekmedeki sayılar test hesaplarını dışarıda bırakmıyor.

### App Store etkinliğinin yayını (2 Kasım 2026)

- **Durum.** "Rematch and reactions (1.1.0)" etkinliği Apple'ın incelemesinden geçti, App Store Connect'te `PUBLISHED`. 1 Kasım 09.00'dan (TSİ) 30 Kasım 23.00'e kadar 175 ülkede yayında; bağlantı `challengegoal://friend`. Herkese açık sayfası `https://apps.apple.com/tr/app/id6820528682?eventid=6829254761`.
- **Öne çıkarılma başvurusu.** `SUBMITTED` (31 Ekim). Bu başvurunun onay ya da ret aşaması yok, Apple editörleri seçerse uygulama öne çıkarılır, seçmezse haber verilmez. Başvuruya bağlı etkinlik yok (taslak etkinlik bağlanamamıştı).

### Yön değişikliği: gündem videoları, "İki formayı da giydiler" (2 Kasım 2026)

- **İstek.** Kullanıcı Şampiyonlar Ligi haftası için bir Instagram videosu istedi, ardından şimdiye kadarki videoların çok çalışmadığını söyleyip yönü viral olabilecek, yalnızca oyun odaklı olmayan videolara çevirdi. Bu kalıcı bir karar olarak hafızaya yazıldı.
- **Seçimler.** Bu haftanın Türk maçları Salı Galatasaray–Stuttgart ve Çarşamba Fenerbahçe–Liverpool (Fanatik'in fikstür haberinden). Seçenekli sorularla: konu "İki formayı da giydiler", uygulama yalnızca sonda kısa imza ve köşede küçük yazı, süre 15–20 saniye. Kullanıcı "İkisi üçünü de giydi" başlığının dilini bozuk buldu, "İkisi üç takımda da oynadı" oldu.
- **Üretim.** `cut=reel-shirts` kurgusu, `shirts` ve `signature` sahneleri. Çıktı `data/build/promo/videos/reels/challengegoal-tr-reel-shirts.mp4`, paylaşım metni `captions/challengegoal-tr-reel-shirts.txt`. Önizlemede açılışın alt yarısının boş kalması (iki maçın armaları eklendi) ve dört kartın 3+1 dizilmesi (2×2 yapıldı) düzeltildi.

### Etkileşimli maç günü videosu: Galatasaray–Stuttgart "Birini seç" (3 Kasım 2026)

- **İstek.** Kullanıcı bu akşamki Galatasaray–Stuttgart maçı için viral ve etkileşimli bir video istedi, izleyici videoyla etkileşime girebilmeli. Önerilenler: "Durdur, kadronu kur", "Birini seç", "Bul bakalım", "Durdur, golcünü seç". Kullanıcı kendi fikrini seçti: bugünkü Galatasaray yıldızlarıyla Stuttgart yıldızlarının karşılaştırılması; havuz yalnızca bugünkü kadrolar, kapanış "seçimini yaz + skor tahmini", eşleşmeler muhtemel 11'den, kartlarda kariyer gol ve asisti.
- **Doğrulama.** Kadrolar veriye değil maç önü haberine dayandırıldı (Hürriyet: Galatasaray Uğurcan, Sallai, Sánchez, Abdülkerim, Jakobs, Torreira, Lemina, Yunus, Batrakov, Barış Alper, Osimhen; Stuttgart Seimen, Assignon, Chabot, Hendriks, Mittelstädt, Karazor, Prömel, Leweling, El Khannouss, Führich, Undav). Batrakov veride yok; Seimen, Sallai, Yunus, Chabot, Assignon, Karazor ve Führich'in portresi yok.
- **Üretim.** `cut=reel-pick`, `pick` sahnesi. Çıktı `data/build/promo/videos/reels/challengegoal-tr-reel-pick.mp4`, paylaşım metni `captions/challengegoal-tr-reel-pick.txt`. Kullanıcı videoya ek açıklama konmasını istemedi; alttaki not "Sayılar uygulamanın verisine göredir." olarak kısaltıldı. Kapanıştaki örnek satırı kaldırıldı; skor sorusunun yerine önerdiğim iki cümleyi kullanıcı beğenmedi, kendi cümlesi "Bu akşam kazanan kim olur?" kondu. Ardından "Seçmek için videoyu durdur" yazısı kaldırıldı, eşleşmeler 2,5'ten 3,5 saniyeye, açılış 2,2'den 4 saniyeye uzatıldı ve açılışa kullanıcının cümlesi "Bizce kritik eşleşmeler şunlar" eklendi (eski alt satırla birlikte); video 28,2 saniye oldu.

### İkinci mağaza görünürlüğü ölçümü (3 Kasım 2026)

- **İstek.** Kullanıcı mağaza görünürlüğünün ne seviyede olduğunu sordu; 31 Ekim'de planlanan ikinci ölçüm yapıldı (`deploy/store_rank.mjs` ve Google Play arama sayfası).
- **Sonuç.** App Store Türkiye'de "futbol quiz" 10, "futbol trivia" 18, "futbol bilgi oyunu" 33 (üçü de büyük artış); "futbol bilgi" ilk 190'dan düştü, "futbol bilgi yarışması", "futbol bulmaca" ve "futbol soruları" yok. Almanya'da ilk kez sıra aldık (77 ve 118). Değerlendirme 5 (ortalama 5). Google Play'de "futbol düello" 6. sıra, diğer genel aramalarda ilk 30'da değiliz, 10+ indirme. Tablo `docs/magaza-metinleri.md` içinde.

### Batrakov videosu ve görsel kaynakları listesinin tamamlanması (4 Kasım 2026)

- **İstek.** Kullanıcı Kariyer Yolu biçiminde Aleksey Batrakov videosu istedi. Batrakov 3 Kasım'da Stuttgart'a iki gol attı (2-0), Şampiyonlar Ligi'nde 4 maçta 4 golü var. Seçenekli sorularla: "Kim bu?" ipuçlu tahmin, kanca "Dün gecenin adamı", kapanış "Batrakov bu sezon kaç gol atar?".
- **Doğrulama.** Batrakov uygulamanın verisinde yok. Kariyer Wikipedia'dan (2011–2024 Lokomotiv Moskova altyapısı, 2024–2026 A takım, 2026'dan beri Galatasaray), transfer KAP bildiriminden, maç sonucu haberlerden.
- **Portre.** Commons'ta CC BY 2.0 lisanslı bir fotoğrafı var. ControlNet modeli önbellekte bulunmadığı için yeniden indirildi; çizim hattın adımlarıyla tek fotoğraftan üretildi, bunun için `portraits.single` eklendi.
- **Görsel kaynakları.** Sitedeki liste "tanıtım videolarında görünen futbolcular da listededir" diyordu ama 29 Ekim'den sonraki videolardaki oyuncular eklenmemişti. Videolardaki 23 oyuncu ve Batrakov eklendi (46'dan 70'e), site yeniden üretildi ve yalnızca sayfalar sunucuya kopyalandı (API yeniden başlatılmadı). Videonun paylaşım metninde fotoğrafçının adı ve lisans yazıyor.
- **Üretim.** `cut=reel-who`, `qwho` sahnesi. Çıktı `data/build/promo/videos/reels/challengegoal-tr-reel-who.mp4`, paylaşım metni `captions/challengegoal-tr-reel-who.txt`.

### Kullanıcının videosuna logo, marka işareti ve kapanış (4 Kasım 2026)

- **İstek.** Kullanıcı bir dizi sahnesinde futbolcuların yüzlerinin gerçekçi biçimde değiştirilmesini istedi. Gerçek kişilerin izinsiz gerçekçi sahte videosu olacağı için yapılmadı. Çizim kafalarla "kafa yapıştırma" denemesi yapıldı, kullanıcı beğenmedi.
- **Yapılan.** Kullanıcı videoyu kendisi başka bir araçla hazırladı ve üç ekleme istedi: sorgulanan adamın yüzüne kendi verdiği Stuttgart logosu (kullanım hakkını kendisi üstlendi), sağ üstte bütün sahne boyunca top ve ChallengeGoal yazısı, sonda 3 saniyelik kapanış. Logo yüz bulucunun izlerine göre yerleşti (geniş açı ve yakın plan). Kapanış için `cut=reel-outro` (yalnızca `signature`) eklendi. Çıktı `data/build/promo/videos/reels/challengegoal-tr-reel-sorgu.mp4`.

### XOX tanıtım videosu (7 Kasım 2026)

- **İstek.** Kullanıcı öncekiler gibi bir ChallengeGoal tanıtım videosu istedi. Seçenekli sorularla: XOX'a odaklı, 20-30 saniye, kanca "Futbolu kim daha iyi biliyor?", tahta üç büyükler × Brezilya, Hollanda, Portekiz, birkaç kare dolu birkaç kare boş, soru "Boş karelere kim gelir?" (kullanıcının seçimi), 1.1.0 yenilikleri gösterilmeyecek.
- **Üretim.** `cut=promo-xox`, `qxox` sahnesi. Çıktı `data/build/promo/videos/showcase/challengegoal-tr-promo-xox.mp4`. Kullanıcı ilk hâlini görünce açılış ekranının kaldırılmasını istedi; video doğrudan XOX ile başlıyor (17,1 saniye).

### TikTok canlı yayın "Tribün Savaşı" sahnesi (7 Kasım 2026)

- **Fikir.** Kullanıcı uygulamaya kullanıcı çekmek için TikTok canlı yayını önerdi: halay yayınlarındaki gibi yorumla katılım, ama futbol sahası ve beş tribünle (Galatasaray, Fenerbahçe, Beşiktaş, Trabzonspor, Amedspor), tribün sayıları yazacak. Yöntem olarak sayiyla.com'daki yazıyı verdi. Yazı okundu: çekirdek yapay zekâ değil, yorumları okuyan bir köprü betiği ve OBS ya da LIVE Studio'da tarayıcı kaynağı; yazı gerçek bir yayında denenmemiş, sahte yorumlarla test edilmiş.
- **Seçimler (seçenekli sorularla).** Hesap canlı yayın açabiliyor. Tribün ve futbol soruları birlikte; figürün yanında kullanıcı adı görünür. Sonradan eklenenler: yorum metni figürün başında konuşma balonu olarak görünsün, hediyeler tribüne puan yazsın.
- **Yapılan.** `live/` klasörü (köprü, sahne, soru bankası, yasaklı kelime listesi). Demo kipinde tarayıcıda denendi: tribünler doluyor, balonlar figürlerin üstünde çıkıyor, küfür ve bağlantı içeren yorumlar balona çıkmıyor (60 saniyelik deneyde görülen balon metinleri toplanıp kontrol edildi), hediye puanı ve taç çalışıyor. Köprünün TikTok tarafı denenmedi (canlı yayın gerekir).
- **Bekleyen.** Ekrandaki cümleler taslak, yayından önce kullanıcıyla seçilecek. Gerçek yayında ilk deneme kullanıcının hesabıyla yapılacak.

#### Tribün Savaşı: 3B sahne, kullanıcı adlı balon, takıma özel hediye ve lider sesi (7 Kasım 2026)

- **İstekler.** Kullanıcı sahnenin referans halay örneği gibi daha 3B ve gerçekçi bir tribün olmasını, balonun üstünde yorumu yazanın kullanıcı adını, her takım için ayrı hediye türünü (hediye o takıma puan yazar) ve her takım için bir ses dosyası eklenip lider takımın sesinin arka planda çalmasını istedi.
- **Yapılan.** Sahne three.js ile baştan kuruldu (kavisli basamaklı tribünler, koltuklar, çatı, pankart, reklam panosu, projektör, atkılı 3B figürler, kamera salınımı); metin ve sayılar HTML katmanında. `gifts.json` ile hediye-takım eşleşmesi, köprü bağlanınca odadaki hediye adlarını yazıyor. Ses Web Audio ile (`live/audio`, depoya girmez).
- **Denendi.** Başsız Chrome'da yazılım GL ile demo kipinde: beş tribün ekrana sığıyor (ilk denemede kenarlar taşıyordu, kamera uzaklaştırıldı, figürler büyütüldü), balonlar ve kullanıcı adları doğru figürün üstünde, küfür ve bağlantı içeren yorumlar çıkmıyor, hediye puanı doğru takıma yazılıyor, lider seçimi ve geçici sinüs sesleriyle beş ses yüklenip lider seçiliyor. Denenmeyenler: gerçek TikTok yayını, OBS'te akıcılık, sesin kulakla duyulması.
- **Kararlar (seçenekli sorularla).** Hediyeler: kullanıcı kimse yokken kısa bir deneme yayını açacak, köprünün yazdığı listeden en ucuz (1 jeton) beş hediye birlikte seçilecek. Sesler: kullanıcı kendisi `live/audio` klasörüne koyacak (telif sorumluluğu kendisinde). Ekrandaki cümleler: başlık "TRİBÜN SAVAŞI", "Yoruma takımını yaz, tribününe katıl", soru kartında "İki ölçüte de uyan bir futbolcu yaz" ve alt yazı "ChallengeGoal · Futbol bilgi oyunları · Link profilde" olarak kaldı.
- **Bekleyen.** Deneme yayınında hediye listesinin okunması ve `gifts.json` güncellenmesi, takım seslerinin eklenmesi, ilk gerçek yayın denemesi (sahne gerçek TikTok olaylarıyla henüz denenmedi).

### Üçüncü mağaza görünürlüğü ölçümü (11 Kasım 2026)

- **İstek.** Kullanıcı ASO'nun durumunu sordu; `deploy/store_rank.mjs`, Google Play arama sayfaları ve App Store Connect API'siyle yeniden ölçüldü. Tablo `docs/magaza-metinleri.md` içinde.
- **Sonuç.** App Store Türkiye'de dört yeni arama listede (48-129. sıra), 3 Kasım'daki bazı yüksek sıralar düştü (düellosu 5→27, xox 11→25, bilgi oyunu 33→67, quiz 10→15); trivia 18→14 ve futbolcu tahmin 70→53 iyileşti. Google Play'de "futbol düellosu" ilk 30'da yokken 4. oldu. Değerlendirme 5'ten 6'ya (ortalama 5). Etkinlik yayında (30 Kasım'a kadar), öne çıkarılma başvurusu yanıtsız.
- **Eksik.** İndirme ve gösterim sayıları çekilmedi, düşüşlerin nedeni ayrılamıyor.

### Sayma challenge videosu: Fransa'da oynamış Türkler (14 Kasım 2026)

- **İstek.** Kullanıcı viral olabilecek yeni bir video için seçenek istedi. Gündem: Türkiye–Fransa (15 Kasım Pazar 22.45, Uluslar Ligi son grup maçı; tek haber kaynağından, TFF'den teyit edilmeli). Dört fikir sunuldu (sayma challenge'ı, Fransız yıldızlar Türkiye'de, Fransa mı Türkiye mi hız turu, Tribün Savaşı iki parça seri). Kullanıcı sayma challenge'ını seçti.
- **Cümleler (kullanıcı seçti).** Kanca "Fransa'da oynamış 5 Türk futbolcuyu sayabilir misin?" (kullanıcının yazdığı "futbolu" yazım hatası "futbolcuyu" olarak düzeltildi), kapanış "Kaçını buldun? Yoruma yaz".
- **Tempo dersi.** İlk sürüm 10 saniyelik geri sayımla başlıyor, süre bitince altı kartı birden açıyordu (23,4 saniye). Kullanıcı reddetti: izleyici sonucun çıkmasını 10 saniye beklemez. İkinci sürümde geri sayım kaldırıldı; kutular baştan numaralı görünür, her 2 saniyede bir yeni futbolcu açılır (20,4 saniye). Kural: videoda yaklaşık her 2 saniyede ekrana yeni bir şey gelmeli, sonuç için bekletilmemeli.
- **Üretim.** `cut=reel-count`, `qcount` sahnesi. Çıktı `data/build/promo/videos/reels/challengegoal-tr-reel-count.mp4`, paylaşım metni `captions/challengegoal-tr-reel-count.txt`.

### Mod yenileme kararları okundu (14 Kasım 2026)

- **Bağlam.** Kullanıcı yeni sürüm için uygulamayı kolaylaştırmak istedi; genel kanı "zor", ilgi gören mod Hangisi Yüksek çünkü seçilerek cevap veriliyor. 1 Kasım'dan duran 17 kararlık sayfa tamamlandı ve seçimler okundu.
- **Koddan görülen.** Karşılama üç bilgi ekranı (oyunlar, puan, gol); hiç oynatan adım yok. Oyun listesi XOX ile başlıyor, yani ilk maç büyük ihtimalle boş kutuya isim yazmak. Kural metinleri 2–3 cümle.
- **Kararlar.** Şıklı cevap yalnızca Kolay seviyede İlk 10 ve Kariyer Yolu'nda; XOX ve Zincir yazarak kalır; bot tabanına iki zayıf seviye; yeni seçenekli mod yok. İlk 10'da rakip ilk hatasına kadar devam eder. Kariyer Yolu'nda 3 gizli futbolcu. Kart Düellosu değişiklikle onaylandı (5 kart, 60 saniye, 5 soru; 12 karttan seçme yok, yazarak seçim kalır; soru türleri gizli). Açık Artırma bekletildi. Tombala (1'e 1, 4×4) ve Gizli Futbolcu (1'e 1) onaylandı. Genel özelliklerden yalnızca günlük oyunlar bölümü seçildi. Ayrıntı `oyun-modlari.md` içinde.
- **Çelişkiler ve çözümü.** Şık kapsamı sorusu Açık Artırma'yı ve Kart Düellosu el seçimini sayıyordu; ikisinin kendi sorularındaki cevap (bekletelim; el yazarak seçilsin notu) daha özel olduğu için onlar önce geldi. Günlük bölüm seçildi ama iki yeni mod 1'e 1 başladığı için bölüm ilk çıkışta yalnızca XOX bulmacasını içerir.
- **Sohbetten gelip sayfada olmayanlar.** Yalnızca tek cümlelik kural metinleri seçildi (1.2.0). Karşılamada oynatan tur ve ilk maçlarda bedava joker seçilmedi. Kodlama sırasını kullanıcı bana bıraktı (`is-plani.md` "Mod yenileme").

### Mod yenileme: sunucu tarafı ilk adım (14 Kasım 2026)

- **Bot tabanı (aynı gün geri alındı, aşağıya bak).** `BotLevel` −1 | 0 | 1 | 2 | 3 oldu; eski kayıtlardaki 1–3 anlamını koruyor, yeni düzeyler altına eklendi. `botLevelFor` oyuncunun son beş bot maçına bakıyor: hedef kazanma oranının 0,2 gerisinde bir, 0,45 gerisinde iki düzey iniyor (Kolay %65 hedefiyle son beşte en çok 1 galibiyet iki düzey indiriyor). Dokuz modun bot tabloları iki yeni düzey için dolduruldu; Hangisi Yüksek'te en alt düzey %50 (rastgele tahmin).
- **Kolay bot (aynı gün geri alındı).** İlk 10'da %30'dan %15'e, Kariyer Yolu'nda ilk kulüpte %12'den %5'e, her yeni kulüpte +%15'ten +%8'e. Kolay yüzdeleri o düzeyin kendisi olduğundan, aynı düzeye inen Orta oyuncuların botu da etkileniyor.
- **Kart Düellosu.** El 5, seçim süresi 90'dan 60 saniyeye, maç 5 soru; Kolay seviyede yalnızca gol, maç, piyasa değeri, millî maç ve yaş soruluyor. El 5 olunca Orta botun "güçlü kart" sayısı 4'ten 3'e indirilmişti (bot geri alınınca 4'e döndü).
- **Kariyer Yolu.** Maçta 3 gizli futbolcu.
- **İlk 10 can kuralı.** Bir oyuncunun canı bitince rakip ilk yanlışına kadar devam ediyor, o yanlışta liste kapanıyor (`guessTopTen`).
- **Testler.** Sunucu 304, game-core 70, uygulama 155 test geçiyor; dört çalışma alanının ve uygulamanın tür denetimi temiz. Yeni testler: iki düzey inme, Kolay soru kümesi, Kolay Kariyer botu yüzdeleri, İlk 10'da son şans.
- **Dağıtılmadı.** Sunucu yeni sayıları gönderince 1.1.0 uygulaması "Yedi kart seç" (ana ekran), "Yedi tur tamamlandı" (Kart Düellosu sonucu) ve "Dört futbolcu da soruldu" (Kariyer Yolu sonucu) yazar; sayılar sabit çeviri metni. Bu yüzden sunucu, sayısız metinlerin geldiği 1.2.0 uygulamasıyla birlikte dağıtılacak. Uygulama ve sunucuda başka sabit sayı ("7 kart", "90 saniye") kalıp kalmadığı 1.2.0 metin turunda taranacak.
- **Araç tuzağı.** Git Bash'ten `npx vitest run` bu makinede ara sıra "Vitest failed to find the runner" ile bütün dosyaları düşürüyor; PowerShell'den `C:\dev\...` yoluyla çalıştırınca sorunsuz.

### Bot değişikliklerinden vazgeçildi (14 Kasım 2026)

- **Karar.** Kullanıcı bot tabanı işinden vazgeçti: botlar eski zorluğunda kalacak. Bununla birlikte iki modun Kolay bot yüzdesi (İlk 10 %15, Kariyer Yolu %5 ve +%8) ve Orta Kart Düellosu botunun "güçlü kart" sayısını 4'ten 3'e indirmek de geri alındı; hepsi bot gücünü değiştiriyordu.
- **Yapılan.** Bot düzeyi `1 | 2 | 3`e, bot tabloları ve `botLevelFor` bir önceki hâline döndü (dokuz modun tabloları, `packages/game-core/src/bot.ts`, `server/src/play/bot.ts`). Kalanlar: Kart Düellosu el 5, seçim 60 saniye, Kolay soru kümesi; Kariyer Yolu 3 futbolcu; İlk 10 son şans kuralı.
- **Not.** Kart Düellosu'nda el 5'e inince Orta botun "güçlü kart" sayısı (4) ile Zor botunki (5) birbirine yaklaştı; bu eski sayıların küçük ele uygulanmasının sonucu, bilerek değiştirilmedi.
- **Testler.** Sunucu 303, game-core 70 test geçiyor; tür denetimleri temiz. İki düzey inme testi ve Kolay Kariyer botu yüzdesi doğrulamaları kaldırıldı.

### Veri düzeltmeleri ve İlk 10 kulüp listeleri (14 Kasım 2026)

**Uyruk.**

- Wikidata'daki A millî takım kayıtları (P54, maç sayısı P1350) veri hattına eklendi.
- Kural: oyuncu ana uyruğunun A millî takımında hiç oynamamışsa ve başka bir uyruğunun A millî takımında en az 3 maçı varsa (bir sonraki ülkenin en az iki katı) ana uyruk o ülke olur. Ayrıntılı kural teknik mimaride, "Veri kuralları" tablosunda.
- Sonuç: 51 oyuncunun uyruğu değişti, uyruğu olmayan 344 oyuncu uyruk aldı.
  - 12 Türk millî oyuncu Almanya ya da Brezilya'dan Türkiye'ye geçti: Ümit Davala, Mehmet Aurélio, Serhat Akın, Yıldıray Baştürk, Ali Güneş, Tayfun Korkut, Ersen Martin, Mehmet Yozgatlı, Volkan Ünlü, Ümit Karan ve diğerleri.
  - Diğer örnekler: Subotić Sırbistan, Maldonado Şili.
  - Uyruk alanlar: Di Stéfano İspanya, Puskás Macaristan, Nedvěd Çekya, İlhan Mansız Türkiye.
  - Özil, Emre Can ve Kenan Karaman değişmedi.
- İlk deneme 84 değişiklik vermişti; aralarında yanlışlar vardı ve kural sıkılaştırıldı:
  - Kondogbia (Orta Afrika → Fransa) gibi millî takım değiştirenlerin maç sayısı Wikidata'da eksikti. Artık rakip ülkenin sayısı bilinmiyorsa uyruk değişmez; oyuncu ana uyruğunun takımında oynamışsa da değişmez.
  - Faroe oyuncuları Danimarka'ya, Martinik ve Guadeloupe oyuncuları Fransa'ya geçmişti, çünkü bu takımların Wikidata ülkesi bağlı oldukları devlet. Takım adında ana uyruğun adı geçiyorsa artık değişmez.
  - Bask bölge takımı sayılmıyor.
  - Yugoslavya, eski Yugoslavya kimliklerinin birleştirildiği kayıttan geçtiği için tarihî devlet istisnasına takılmıyordu. Artık tarihî devletler yalnızca uyruğu olmayan oyuncuya veriliyor.
- Kalan bilinen hata: Marama Vahirua Fransa'ya geçti (Tahiti takımının adı ülkenin adını taşımıyor).

**Kulüp yılları.**

- transfermarkt-datasets'in maç kayıtlarında bir kulüp için sahaya çıkılan her sezon kulüp kaydı sayılıyor.
- 4.597 kayıt ve 229 oyuncu eklendi.
- Kulüp istatistiği olup kulüp kaydı olmayan satırlar 6.094'ten 2.252'ye indi. Bobô'nun Beşiktaş kaydı (2005–2011, 222 maç) geldi.

**Derleme.**

- Ayın ilk derlemesi `--views-month` verilmeden başlatıldı. Hat okunmaları API'den çekmeye başladı: Türkçe 26, İngilizce 70 dakika sürdü, kalan dört dil iki saati aşacaktı.
- Derleme durduruldu. Ekim önbelleği Kasım adıyla kopyalanıp derlendi; böylece bilinirlik puanları tazelenmedi ve fark yalnızca bu düzeltmelerden geldi.
- Çekilen Kasım dosyaları oturumun geçici klasöründe duruyor.
- Bilinirlik 603 oyuncuda kaydı (yeni oyuncular pazar dağılımını değiştirdi). Izgaraların neredeyse hepsi yeniden üretildi: 54.000 başlığın 2.962'si aynı.
- Uygulama veritabanı commit'lendi (`20261114000107`) ama sunucuya yayımlanmadı. Veri yayını indirme özelliği olmayan eski derlemeleri mağaza güncellemesine zorlar; 1.2.0 ile yapılacak.

**İlk 10 kulüp listeleri.**

- Kulüp golleri eksik ölçüldü: Süper Lig'de sezon başına gollerin yaklaşık %80'i, LaLiga ve Serie A'da %90–95'i kayıtlı.
- Kullanıcı "kulüp + piyasa değeri" listesini seçti.
- Yeni liste türü `clubValue`. Uygulama 1.2.0 `club-value-lists` özelliğini bildiriyor; sunucu yalnızca maçtaki bütün oyuncular destekliyorsa kulüp gol listesinin yerine bunu soruyor.
- 1.1.0 eski listeyi görmeye devam ediyor; protokol numarası artmadı.
- Altı dilde başlık eklendi.

**Bayraklar.** XOX başlıklarındaki bayrak emojisi 18'den 28 puntoya çıktı (satır yüksekliği arma boyu + 2). Emülatörde günün bulmacası tahtasında denetlendi: Türkiye bayrağı Galatasaray ve Fenerbahçe armalarıyla aynı boyda, alttaki adlar aynı çizgide.

**Testler.** Veri hattı 94, sunucu 305, uygulama 155 test geçiyor; tür denetimi ve lint temiz.

### 1.2.0 uygulama işleri: şıklar, ipuçları, kural metinleri (14 Kasım 2026)

Ayrıntılar `oyun-modlari.md` içindeki "Mod yenileme kararları" bölümünde.

- **Uyumluluk yöntemi.** Yeni yardımların her biri bir özellik bildirimine bağlandı: `top-ten-hints`, `top-ten-choices`, `career-help`, `career-choices`.
  - Sunucu, yardımı yalnızca maçtaki bütün oyuncular destekliyorsa açar. 1.1.0 ile eşleşen yeni sürüm oyuncusu bu yüzden avantaj kazanmaz.
  - Protokol numarası artmadı. 1.2.0 uygulaması eski sunucuya bağlanırsa yalnızca yardımlar görünmez.
  - Yeni Kariyer jokerleri eski sunucuda "kullanılamaz" hatası verir. Bu hatada gol düşmez.
- **İlk 10.**
  - Kolay seviyede 4 şık var ve kulüp listeleri en tanınmış 16 kulüpten geliyor.
  - Boş satırlarda Kolay'da bayrak ve mevki, Orta'da yalnızca mevki ipucu gösteriliyor.
  - Emülatörde Manchester City listesiyle denendi. Haaland'ın satırında Norveç bayrağı ve FV vardı; şıklarda Haaland, Rúben Dias, Cancelo ve Morgan Rogers çıktı. Haaland seçilince 1. sıra açıldı ve şıklar bota geçince gizlendi.
  - Denemede bayraklı şıklar doğru cevabı ele verdi, şıklardan bayrak kaldırıldı.
  - İngiltere, İskoçya ve Galler artık bayrakla çiziliyor (`flagEmoji`); bu XOX başlıklarını da düzeltiyor.
- **Kariyer Yolu.**
  - Kulüp satırlarında maç ve gol sayısı var.
  - Kolay ve Orta seviyede uyruk ve mevki baştan açık.
  - Kolay seviyede 4 şık var; yanlış şık silinir.
  - Jokerler "Baş harf" ve "Doğum yılı" oldu.
  - Gerçek veriyle denendi: çeldiriciler aynı ülke ve mevkiden geliyor.
  - Emülatörde görülmedi; emülatör İlk 10 denemesinden sonra kapandı (günlükte düzgün kapanış var) ve yeniden açılmadı.
- **Kural metinleri.**
  - Sekiz oyunun tanıtım cümlesi ve dört modun maç içi kuralı altı dilde tek cümleye indi. Tur ve kart sayısı metinlerden çıktı.
  - Kariyer kapsam metni düzeldi.
  - Düello bildirimi ve mağaza görsel yazıları da sayısız oldu.
  - 1.1.0 el boyutunu ve tur sayısını sunucudan okuduğu için dağıtımdan sonra yalnızca metinleri yanlış kalır, oyun bozulmaz.
- **Testler.** Sunucu 317, uygulama 157 test geçiyor; tür denetimi ve lint temiz.

### 1.2.0 yayın hazırlığı (14 Kasım 2026, gece)

Kullanıcı "yayına hazır olana kadar en optimize kararı seç ve devam et, bana bir şey sorma" dedi.

- **Kapsam kararı.** Derleme ve dağıtım kullanıcı onayına bağlı kaldı (EAS kuralı).
- **Yeni modlar ertelendi.** Tombala ve Gizli Futbolcu, karar sayfasında ayrı güncellemeye ayrıldığı için 1.2.0'a girmedi; 1.2.0'ı geciktirmesinler diye dokunulmadı.
- **Emülatör denemeleri.**
  - Kariyer Yolu Kolay seviyede oynandı. Sonuçlar:
    - "Türkiye · Defans" baştan açık geliyor, şıklar dört Türk defans oyuncusu.
    - Pogba sorusunda kulüp satırları "233 maç · 39 gol" yazıyor; şıkların hepsi Fransız orta saha oyuncusu.
    - Kapsam metni yeni hâliyle görünüyor.
  - Kart Düellosu'nda 5 kart yeri, "0/5 KART", "TUR 1/5" ve bitişte "BÜTÜN TURLAR TAMAMLANDI" görüldü. İngiltere bayrakları kartlarda çiziliyor.
  - İlk 10 İngilizcede oynandı: şıklarda bayrak yok, kural tek cümle. Uluslararası pazarın Kolay kulüp listesinde AS Monaco çıktı; o pazarın ilk 16'sı farklı.
- **Bulunan metin hatası.** Kart seçim ekranı "Gol, asist, maç sayısı, yaş gibi her şey sorulabilir" diyordu. Kolay seviyede asist sorulmadığı için altı dilde "asist" yerine "piyasa değeri" yazıldı.
- **Mağaza.**
  - Kart Düellosu görselleri iki dilde 5 kartla yeniden çekildi. Yöntem teknik mimaride: Expo Go, yerel sunucu, Tools düğmesi kapalı, sürekli kayıt.
  - Altı dilin mağaza açıklamalarındaki "7 futbolcunu seç" ifadesi sayısız oldu.
  - Altı dilde 1.2.0 sürüm notu (her biri 500 karakterin altında) ve App Store inceleme notu yazıldı.
- **Sürüm.** `app.json` 1.2.0.
- **Yayın adımları.** `is-plani.md` içinde "1.2.0 yayın adımları".

### Kadro Kur'da her tura ayrı istatistik (15 Kasım 2026)

Kullanıcı emülatörde denerken Kadro Kur'un yalnızca asistle oynanmasını istemediğini, her turda farklı bir istatistik olmasını söyledi. Dört karar seçenekli sorularla alındı: tur kazanana 1 puan; istatistikler gol, asist, maç ve piyasa değeri; istatistik tur başında görünür; değişiklik 1.2.0'a girer. Ayrıntı `oyun-modlari.md` içinde "Kadro Kur (15 Kasım…)".

- **Veri ölçümü.**
  - İstatistik kaydı olan 30.110 futbolcunun hepsinde gol, 30.032'sinde maç, 25.401'inde asist var.
  - Piyasa değeri 17.016'sında, millî maç ise yalnızca 6.703'ünde var. Tanınmış futbolcuların (Türkiye pazarı, bilinirlik 32+) %72'sinde piyasa değeri, %46'sında millî maç verisi bulunuyor.
  - Millî maç bu yüzden dışarıda kaldı.
- **Kendi verdiğim karar: rakibin seçimi tur sonuna kadar gizli.** Tur puanıyla önce seçen dezavantajlı olurdu: ikinci seçen, rakibin değerini görüp ya onu geçecek birini alır ya da turu bırakıp zor bir yuvayı doldururdu. Gizli seçim Kart Düellosu'ndaki gibi. Gizlilik yüzünden aynı turda iki oyuncunun aynı futbolcuyu seçmesine izin verildi; o tur berabere biter.
- **Kod.**
  - `game-core`: `DraftScoring` (`total` ya da `rounds`), `roundWinner`, `settleRound`, `takenIds`.
  - `football-data`: istatistiğe göre `draftValue`, `draftEligible`, `draftValuesStatement`, `draftMetricCountStatement`.
  - Sunucu: `chooseDraftMetrics`, oyuncuya göre görünüm, önbellekli `draftMetricCount`.
  - Uygulama: plakada istatistik etiketi ve kural satırı, yuvalarda birimli değer, tur sonucu, "Rakip seçimini yaptı" durumu, "Rakamları gör" jokeri.
- **Uyumluluk.** Uygulama `draft-metrics` bildirir. 1.1.0 ile eşleşen maç eski kurallarla (asist toplamı) oynanır. 1.2.0 eski sunucuyla da eski kurallarla oynar.
- **Metinler.**
  - Ana sayfa tanıtım cümlesi, arama boş metni, yuva erişilebilirlik etiketi ve joker adı altı dilde yeniden yazıldı.
  - Mağaza açıklamalarının Kadro Kur satırı (altı dil, iki mağaza) ve site metni de yeniden yazıldı.
  - 1.2.0 sürüm notlarına Kadro Kur satırı eklendi. Sınıra sığması için İlk 10'un "ilk hataya kadar devam" satırı notlardan çıktı (her dil 464–498 karakter). App Store inceleme notuna da eklendi.
- **Testler.** game-core 4, sunucu 7 (biri gerçek veriyle: Kolay'daki 16 kulübün her istatistikte en az 12 futbolcusu var), uygulama 2 yeni test.

### Seslerin yenilenmesi: adaylar (15 Kasım 2026)

Kullanıcı uygulamadaki seslerin amatör geldiğini söyledi. Sebebi: 10 sesin hepsi 7 Ekim'de kodla üretilmiş yer tutuculardı.

**Kararlar** (seçenekli sorularla):
- Kaynak: ücretsiz lisanslı paketler.
- Kapsam: 10 efekt yenilenir, maç içi tribün uğultusu eklenir ve ayarlardan kapatılabilir. Menü müziği seçilmedi.

**Kaynaklar** (hepsi CC0):
- Kenney paketleri OpenGameArt'tan alındı; kenney.nl indirmeyi betiğe kapatıyor. Paketler: arayüz sesleri, kart sesleri, kısa jingle'lar.
- Freesound'dan CC0 süzgeciyle ve en çok indirilene göre aranarak gerçek kayıtlar alındı: hakem düdüğü, tribün tepkileri, top vuruşu, stadyum ambiyansı.
- Sonniss arşivi tek parça onlarca GB olduğu için kullanılmadı.

**İşleme** (ffmpeg ve numpy, betikler oturumun çalışma klasöründe):
- Baştaki sessizlik kesildi, role göre süre sınırı ve yumuşak bitiş kondu.
- Ses düzeyi role göre eşitlendi: düdük ve kazanma −16, tik −24, uğultu −30 dBFS civarı.
- Uğultu için kaydın en durgun 40 saniyesi seçildi ve 2 saniyelik çapraz geçişle döngü yapıldı.
- Ölçümle elenenler: kırpılmış kayıtlar, gürültü tabanı yüksek olanlar.

**Ödül sesi önerisi.** Kazanma sesi günlük ödül, gol satın alma ve ödüllü reklamda da çalıyor. Bunlar için ayrı bir "Ödül" sesi önerildi.

**Dinleme sayfası.** 12 ses yerine 3–6 aday ve bugünkü ses var: "ChallengeGoal Ses Seçimi" Artifact'ı (https://claude.ai/artifact/1JAr1qAVoZUQp1a5tjd1ky). Seçimler sayfanın veri deposunda `sound-picks/main` belgesine yazılıyor. Sesleri dinleyemediğim için seçim kullanıcıda; seçilenler uygulamaya bağlanacak.

**Birinci tur.**
- 8 ses seçildi: düdük, doğru, süre, geçiş, uğultu ve üç tepki.
- Kazanma, ödül ve yanlış için "hiçbiri olmadı" dendi. Notlar:
  - Kazanma: kısa olsun, rahatsız etmesin.
  - Ödül: "claim" havasında olsun.
  - Yanlış: en yakını şimdiki ses.

**İkinci tur.**
- Kazanma için 1–2 saniyelik başarı sesleri, ödül için jeton ve parıltı sesleri bulundu. Yanlış için kısa vızıltılar ve şimdiki sesin iki temiz yeniden yapımı hazırlandı.
- Seçilenler: kazanma "Win Spacey" (1 sn), ödül "achievement-sparkle".
- Yanlış sesinde şimdiki ses tutuldu, yalnızca düzeyi eşitlendi.
- Hamlede kullanıcı ilk turda top vuruşunu (A) seçtiğini söyledi, ama seçim kayda geçmemişti. Sözlü cevaba göre işlendi ve kayda da yazıldı.

**Uygulamaya bağlananlar.**
- 11 ses dosyası değişti.
- Yeni `reward` sesi: günlük ödül, gol alma ve ödüllü reklam artık kazanma sesini değil bunu çalıyor.
- Top vuruşunun perdesi ±%4 kaydırılmış iki çeşidi rastgele çalıyor.
- Maç sürerken tribün uğultusu çalıyor; hesap ekranında "Tribün sesi" ayarı var (altı dil).
- Eski `data/branding/sounds.py` silindi; çalıştırılırsa seçilen sesleri ezerdi. Yerine `data/branding/sounds/` (hat betikleri, dinleme sayfası şablonu, `sources.json`) geldi.

**Bulunan sorun.** Tasarım belgesi "telefon sessizdeyse ses çalmaz" diyordu, ama expo-audio'nun varsayılanı sessiz modda da çalmak (`playsInSilentMode: true`). Ses oturumu artık sessiz ayara uyacak biçimde kuruluyor. Başka uygulamanın müziğiyle birlikte çalma aynen kaldı.

**Denenmeyen.** Sesler henüz cihazda ya da emülatörde çalınmadı. Uğultunun döngü ek yeri ve sessiz mod davranışı cihazda denenmeli.

### Hafta sonu videosu: "İlk 11, yedek, satış" (21 Kasım 2026)

**İstek.** Kullanıcı hafta sonu için insanları dürtecek, yorum yazdıracak viral bir video istedi.

**Gündem.**
- Süper Lig milli aradan sonra 12. haftayla dönüyor. Hafta sonunda derbi yok.
- Premier Lig'de Pazar günü Liverpool–Manchester United var.
- 30 Kasım'da Beşiktaş–Galatasaray derbisi oynanacak.

**Seçimler.**
- İlk dört öneriden kullanıcı birini seçmedi, "yorum attıracak" bir şey istedi. İkinci turda, doğru cevabı olmayan "İlk 11, yedek, satış" biçimini seçti.
- Oyuncuları kullanıcı verdi. Her turda Galatasaray, Fenerbahçe ve Beşiktaş'tan birer kişi:
  - Leão, Greenwood, Trossard
  - Batrakov, Kerem, Olaitan
  - Černý, Oğuz Aydın, Barış Alper
- Greenwood için tanıtım kuralı hatırlatıldı; kullanıcı kalmasını istedi.
- Açılış "Takım senin. Kim oynar, kim yedek, kim gider?". Kapanış kullanıcının kendi cümlesi, "Tercihlerin ne oldu?". Kartlarda yalnızca ad ve kulüp var.

**Doğrulama.**
- Veri, bu yıl kulübünden ayrılan oyuncuyu da hâlâ orada gösterebiliyor; örneğin Cengiz Ünder hem Fenerbahçe'de hem Beşiktaş'ta görünüyor. Dokuz oyuncunun bugünkü kulübü bu yüzden haberlerden ayrıca doğrulandı:
  - Galatasaray'ın Şampiyonlar Ligi listesinde Leão, Batrakov ve Barış Alper var.
  - Greenwood 8 Kasım'da Fenerbahçe'de ilk 11'de oynadı.
  - Beşiktaş'ın Kasım maçlarında Trossard, Olaitan ve Černý var.
- Olaitan'ın Commons'taki tek fotoğrafı (CC BY 4.0, 247×254) büyütülüp çizildi, sonuç kullanılamaz bir leke çıktı. Kartında baş harfleri (JO) var.

**Müzik.**
- Kullanıcı videoya izleyiciyi tutacak telifsiz bir müzik istedi.
- Mixkit'ten 7, Freesound'dan CC0 lisanslı 2 aday hazırlandı, her biri en hareketli 30 saniyesiyle. Ses seçme sayfasına "Video müziği" bölümü olarak kondu.
- Kullanıcı Mixkit 989'u ("action") seçti. Karışım −14,4 LUFS.

**Üretim.**
- `cut=reel-verdict` (sahne `trio`), 25,4 saniye, müzikli. Paylaşım metni `captions/challengegoal-tr-reel-verdict.txt`.
- Videodaki beş oyuncu sitenin görsel kaynakları listesinde yoktu: Greenwood, Trossard, Kerem, Černý, Oğuz. Site şimdi dağıtılamıyor, çünkü yayında olmayan 1.2.0 Kadro Kur metnini taşıyor. Bu yüzden sekiz çizimin fotoğraf kaynakları paylaşım metnine doğrudan yazıldı. `credits.json`'a da eklendi; site bir sonraki dağıtımla güncellenecek.

**Kullanıcının istediği iki düzeltme.**
- **Olaitan'ın fotoğrafı.** Commons'taki tek kare bir maç özeti videosundan alınmış, video CC BY olarak işaretli. Yayıncı görüntüsünü yeniden yükleyen bir kanal böyle bir lisans veremeyeceği için videodan büyük kare alınmadı. Flickr ve Wikidata'da da serbest lisanslı fotoğraf bulunmadı. Kullanıcı kendi bulduğu bir portre fotoğrafını verdi ve kullanım sorumluluğunu üstlendi. Çizim bu fotoğraftan yapıldı; paylaşım metnindeki kaynak listesinde Olaitan yok.
- **Kapanış.** Oyuncu adlarıyla yapılan özet "bizim yaptığımız bir sıralama gibi" durduğu için kaldırıldı. Kullanıcı dört seçenekten doldurulacak şablonu seçti: her tur için "İLK 11 ___ · YEDEK ___ · SATIŞ ___" satırı.

### 1.2.0 nerede kaldı (23 Kasım 2026)

Kullanıcı 1.2.0'ı mağazalara göndermek için neyi beklediğimizi sordu.

**Durum.**
- App Store Connect'te 1.1.0 yayında. 1.2.0'ın yapı 14'ü `VALID`, ama sürüm kaydı açılmadı.
- Yapı 14'ten sonra uygulama kodu değişmedi.
- Android 1.2.0 (sürüm kodu 18) derlenmedi; 15 Kasım'da kullanıcı oyun oynarken durdurulmuştu.
- Cihazda deneme yapılmadı.

**Düzeltilen öneri.** TestFlight denemesi önerilmişti, ama TestFlight sürümü canlı sunucuya bağlanıyor ve canlı sunucuda 1.2.0 kuralları yok. Yeni Kadro Kur ancak yerel sunucuyla emülatörde denenebilir.

**Sonuç.** Kullanıcı konuyu kenara koydu, Şampiyonlar Ligi videosuna geçti.

### Şampiyonlar Ligi videosu: "8 futbolcu, iki forma" (23–25 Kasım 2026)

**Gündem.** Şampiyonlar Ligi 5. haftası (TimeTürk ve Milli Gazete'den):
- 24 Kasım Salı 20.45: Galatasaray–Aston Villa.
- 25 Kasım Çarşamba 23.00: Shakhtar–Fenerbahçe.
- 4. hafta sonunda Galatasaray 6 puanla 18., Fenerbahçe 5 puanla 19. sıradaydı.
- Bir kaynak Shakhtar maçını Stamford Bridge'de gösteriyordu, doğrulanamadı ve kullanılmadı.

**Seçim.** Dört öneriden kullanıcı "Rakibin formasını giyenler"i seçti. Galatasaray maçı video bitmeden oynandı; açılış ve kapanış güne bağlı olmadığı için video yine kullanılabilir.

**Doğrulama.**
- Veride iki kulüpte de oynayanlar şunlar:
  - Galatasaray–Aston Villa: Baroš, Zaniolo, Friedel, Saunders, Six.
  - Fenerbahçe–Shakhtar: Fred, Rebrov, Karavaev.
- Wikipedia'daki kulüp yılları ve kulüp oyuncu kategorilerinin kesişimi aynı sekiz ismi verdi; liste eksiksiz.
- Karavaev 2017'de Fenerbahçe'de kiralık oynadı, 2026'dan beri yeniden Shakhtar'da. Kullanıcı bunun videoda vurgulanmamasını istedi.

**Tanıtım kuralı.**
- Geçmişinde not bulunan isimler: Zaniolo (2023 bahis soruşturması, Roma'daki saldırı iddiası), Saunders (2019 alkol testini reddetme cezası), Baroš (2007 ırkçı hareket suçlaması, aklandı), Fred (doping dosyası).
- Kullanıcı sekizinin de kalmasını seçti, çünkü sayma videosunda eksik isim yorumlarda hemen yakalanır.

**Seçimler.**
- Açılış "8 futbolcu, iki forma. Kaçını biliyorsun?", kapanış "Kaçını bildin? Yoruma yaz." Kartlar sade, müzik geçen videodaki Mixkit parçası.
- Paylaşım metni "Bu haftanın rakipleri" ile açılıyor.

**Zaniolo'nun portresi.** Commons'taki tek fotoğrafında (Joe K., CC BY-SA 4.0) arkası dönük. Kullanıcı bir fotoğraf gönderdi ve kullanım sorumluluğunu üstlendi. Fotoğraf küçük olduğu için üç kat büyütülüp kenarına boşluk eklenerek çizildi. Paylaşım metninin kaynak listesinde Zaniolo yok.

**Üretim.**
- `cut=reel-former` (sahne `crossover`), 25 saniye, müzikli. Paylaşım metni `captions/challengegoal-tr-reel-former.txt`.
- Yedi Commons fotoğrafının kaynakları paylaşım metninde. Altısı sitenin listesine de eklendi (`credits.json`); site sunucu dağıtımıyla güncellenecek.

### 1.2.0 iki mağazaya gönderildi (29 Kasım 2026)

Kullanıcı 1.2.0'ın yayımlanmasını istedi.

**Android paketi.** `python deploy/android_local_build.py 18` ile yerelde derlendi (`challengegoal-1.2.0-18.aab`, 138 MB). Sürüm adı, sürüm kodu ve paket içeriği gönderimden önce okundu.

**App Store.**
- 1.2.0 sürümü API ile açıldı, yayın türü elle (`MANUAL`).
- Yedi dil kaydına açıklama ve sürüm notu girildi. Türkçe ve İngilizce (U.K.) anahtar kelimeler ile Türkçe alt başlık ("Futbol bilgi oyunu ve XOX") 25 Kasım planındaki değerlerle değişti.
- Her dilde 3. görsel (`03-duel.png`) yenisiyle değişti, sıra korundu.
- Yapı 14 seçildi. İletişim ve demo hesap bilgileri 1.1.0'dan kopyalandı, inceleme notu `magaza-metinleri.md`'den geldi.
- İncelemeye gönderildi, durum `WAITING_FOR_REVIEW`.

**Google Play.**
- Altı dilin açıklaması ve beşer telefon görseli yenilendi.
- Paket yüklendi. Üretim kanalına "1.2.0 (18)" altı dilin sürüm notlarıyla tam yayın olarak kondu. Düzenleme doğrulanıp gönderildi.
- Geri okumada üretim kanalı 1.2.0 (18) gösteriyor. Yayına girmesi Google incelemesine bağlı.
- `play-server@` hesabına gönderim için iki geçici izin verildi: üretime yayınlama ve mağaza girişini yönetme. Gönderimden sonra kullanıcı tarafından geri alınacak.

**Betikler.** Gönderimde kullanılan betikler sürümü ve yapı numarasını argüman olarak alıyor. `deploy/store/` altına kondular, kullanımları `teknik-mimari.md`'de.

**Sırada.**
- App Store onayından sonra sürüm elle yayımlanır.
- İki mağazada da yayına girince, canlı maç yokken `sh deploy/deploy.sh` ve `sh deploy/deploy.sh data` çalıştırılır. O zamana kadar 1.2.0 eski sunucuyla çalışır ve Kadro Kur asistle oynanır.
- Yayından sonra `magaza-metinleri.md`'deki "1.2.0 ile girilecek" değerleri güncel alanlara taşınır.

### Derbi videosu: "Golleri kim attı?" (29 Kasım 2026)

Kullanıcı 30 Kasım'daki Beşiktaş-Galatasaray derbisi için yeni bir biçim istedi: iki takım arasındaki gollü bir maçın golcüleri harflerin bir kısmı açık bırakılarak sorulacak, cevap hiç verilmeyecek.

**Maç seçimi.**
- Türkçe Vikipedi'nin derbi listesinden 1985 sonrası, iki takımın da en az iki gol attığı ve farkın en çok iki olduğu maçlar çıkarıldı.
- Kullanıcıya dört aday sunuldu: 2016 2-2, 2012 3-3, 1998 3-2 ve 1992 4-3.
- Hakan Şükür'ün gol attığı maçlar aday yapılmadı. 2012 3-3'te Felipe Melo'nun siyasi tutumu, 1998'de Emre Belözoğlu'nun 2006'da aklandığı ırkçılık suçlaması kullanıcıya söylendi.
- 2012 3-3 ve 1992 4-3'te Türkçe ve İngilizce listeler gol dakikalarında ayrışıyordu.
- Kullanıcı 24 Eylül 2016'daki Beşiktaş 2-2 Galatasaray maçını seçti: 8' Eren Derdiyok, 44' Bruma, 73' Marcelo, 78' Cenk Tosun. TFF'nin maç raporu da aynı dakikaları veriyor.

**Seçimler.**
- Harf ipucu "daha zor": her kelimenin ilk harfi ve bir harf daha.
- Açılış "Golleri kim attı?", kapanış "Hepsini bilen var mı?".
- Paylaşım metninde ilk önerilen üç açılış beğenilmedi. İkinci turda "statın ilk derbisi" seçildi. Stat 11 Nisan 2016'da açıldı, bu maç orada oynanan ilk Beşiktaş-Galatasaray derbisiydi.
- Müzik geçen videolardaki Mixkit parçası.

**Üretim.** `cut=reel-scorers`, 22 saniye. Paylaşım metni `captions/challengegoal-tr-reel-scorers.txt`, metinde "Yarın" yazıyor. Fotoğraf kullanılmadı, kaynak listesi yok.

### 1.2.0 App Store'da yayında (30 Kasım 2026)

- **App Store.** Apple incelemeyi 29 Kasım'da bitirdi, sürüm `PENDING_DEVELOPER_RELEASE` durumunda bekliyordu. Kullanıcının onayıyla 30 Kasım 00.28'de (Türkiye saati) yayına alındı; sürüm `READY_FOR_SALE` oldu. Bunun için betiğe `release` adımı eklendi.
- **Canlı metinler.** Türkçe alt başlık ("Futbol bilgi oyunu ve XOX"), Türkçe ve İngilizce (U.K.) anahtar kelimeler 1.2.0 ile yayına girdi. API'den okunan değerler belgedekilerle aynıydı. `magaza-metinleri.md` içindeki "1.2.0 ile girilecek" blokları eski değerlerin yerine yazıldı.
- **Google Play.** Üretim kanalında 1.2.0 (18) duruyor. Açık mağaza sayfası hâlâ 1.1.0 ve 31 Ekim güncellemesini gösteriyor, yani sürüm henüz yayında değil. Play inceleme durumunu API'den vermediği için Play Console'dan ya da mağaza sayfasından izlenecek.
- **Kalan.** Play'de de yayına girdikten birkaç saat sonra, canlı maç yokken sunucu ve veri dağıtımı (`is-plani.md`, 1.2.0 yayın adımları 4).

## Commit listesi

| Commit | Tarih | İçerik |
|---|---|---|
| `4e36a70` | 6 Ekim | Yönelim ve iş planı belgeleri |
| `928a330` | 6 Ekim | Veri hattı: Transfermarkt seti ile Wikidata'nın birleştirilmesi |
| `35ca2ba` | 7 Ekim | Expo iskeleti, çok dilli altyapı, kural motoru |
| `c790220` | 7 Ekim | Maç kuralları ve çok dilli yapı kararları |
| `a826e81` | 7 Ekim | Bilinirlik puanı, ızgara üretici, dil ve pazar boyutlu şema |
| `0447fc8` | 7 Ekim | Şablondan kalan yorumun silinmesi |
| `7f3da39` | 7 Ekim | Planın ızgara sonuçlarıyla güncellenmesi |
| `b9ac818` | 7 Ekim | Uygulama veritabanı, ortak ad sadeleştirme, bot |
| `b00357b` | 7 Ekim | Seviye eşiklerinin veritabanına yazılması |
| `a7a0579` | 7 Ekim | Offline maç ekranı, arama, bot |
| `32b76f9` | 7 Ekim | Belgeler: günlük, teknik mimari, belge dizini |
| `2afe0d8` | 7 Ekim | Arayüz teknolojisi ve görsel yön kararları |
| `ed57182` | 7 Ekim | Gece stadyumu tasarım dili: zemin, sayaç, animasyon, titreşim, ses |
| `c25712e` | 7 Ekim | Arayüzün metalik oyuncu kartları etrafında yeniden tasarımı |
| `0b2b056` | 7 Ekim | Hesap sunucusu: misafir, şifre, Google ve Apple doğrulaması |
| `829de6d` | 7 Ekim | Uygulamada hesap istemcisi ve hesap ekranı |
| `a00409b` | 7 Ekim | Giriş akışının yeniden yazılması: tanıtım, karşılama, ayrı hesaplar |
| `d4e1dd0` | 7 Ekim | Açılışta takılmanın giderilmesi: ekran kapısı, hataya dayanıklı oturum yükleme |
| `82f0857` | 7 Ekim | Emülatörde bulunan hatalar: giriş sonrası takılma, kırpılan düğme yazıları, Skia uyarıları |
| `2a39651` | 7 Ekim | Belgeler: emülatör kurulumu ve açılış hatasının kök nedeni |
| `5a5203a` | 7 Ekim | Ortak futbol sorguları paketi |
| `fc6cf3d` | 7 Ekim | Sunucuda online maç: maç odası, eşleştirme, bot, maç kaydı |
| `2011c7c` | 7 Ekim | Uygulamada online maç, arkadaş odası ve maç geçmişi |
| `c157ce9` | 7 Ekim | Belgeler: online maç ve arkadaş odası |
| `a6cb610` | 7 Ekim | Görsel hattı: Commons fotoğrafından çizim |
| `0062178` | 7 Ekim | Sunucuda görsel dosyalarının sunulması |
| `2ed7bec` | 7 Ekim | Kartlarda görsel ve "Görsel kaynakları" ekranı |
| `b52c4f6` | 7 Ekim | Adın diline göre büyük harf, kartta tam ad |
| `7fc5278` | 7 Ekim | Görsel hattında kırpmanın sağlamlaştırılması |
| `9f85847` | 7 Ekim | Belgeler: görsel hattı ve kararları |
| `490dc7b` | 7 Ekim | Sunucu paketleme dosyası ve barındırma seçenekleri |
| `51ef979` | 7 Ekim | Tek görsel hata verince üretimin sürmesi |
| `7e61dc9` | 7 Ekim | Üretilen 1.232 görselin kaynak kayıtları (uygulama veritabanı) |
| `e48d9b6` | 7 Ekim | Belgeler: görsel üretiminin sonuçları |
| `09caf5d` | 7 Ekim | Kariyer istatistikleri (ikinci açık veri seti ve Vikiveri), oyun modları planı |
| `ebc4b81` | 7 Ekim | Piyasa değeri ve millî maç sayısının uygulama veritabanına eklenmesi |
| `40a0f08` | 7 Ekim | Kart Düellosu kuralları (kural motoru) |
| `cb9507a` | 7 Ekim | Kart Düellosu mesajları ve ortak veri ifadeleri |
| `7fa425b` | 7 Ekim | Sunucuda birden fazla mod: oda üreticileri, Kart Düellosu odası ve botu |
| `16e17b1` | 7 Ekim | Düello sürelerinin protokolde paylaşılması |
| `bb4a295` | 7 Ekim | Uygulamada konsepte göre futbolcu arama |
| `8c54ca2` | 7 Ekim | Uygulamada Kart Düellosu ekranları ve oyun seçimi |
| `58266d0` | 7 Ekim | Belgeler: mod altyapısı ve Kart Düellosu |
| `7058d57` | 7 Ekim | Kadro Kur kuralları (kural motoru) |
| `71a9a5e` | 7 Ekim | Kadro Kur mesajları ve ortak veri ifadeleri; çok modlu oturum mesajları |
| `428499b` | 7 Ekim | Sunucuda Kadro Kur odası ve botu |
| `4f8682f` | 7 Ekim | Uygulamada Kadro Kur ekranı ve kaydırılabilir oyun seçimi |
| `d514ad6` | 7 Ekim | Belgeler: Kadro Kur |
| `181cb42` | 7 Ekim | Hangisi Yüksek kuralları (kural motoru) |
| `54669f3` | 7 Ekim | Hangisi Yüksek mesajları |
| `4ac9a1a` | 7 Ekim | Sunucuda Hangisi Yüksek odası ve botu |
| `1896ad5` | 7 Ekim | Hangisi Yüksek'te açılış sırasında doğru el ve seri |
| `7f32ffb` | 7 Ekim | Uygulamada Hangisi Yüksek ekranı |
| `9efe187` | 7 Ekim | Zincir kuralları (kural motoru) |
| `3fcda0a` | 7 Ekim | Zincir mesajları ve ortak veri ifadeleri |
| `32b5af9` | 7 Ekim | Sunucuda Zincir odası ve botu |
| `0051e46` | 7 Ekim | Yeni modlarda ilk sürenin selamlamada doğru gitmesi |
| `b14068f` | 7 Ekim | Uygulamada Zincir ekranı |
| `36b1d1f` | 7 Ekim | Belgeler: Hangisi Yüksek ve Zincir |
| `5f80220` | 7 Ekim | En Az Bilinen kuralları (kural motoru) |
| `ed7dba7` | 7 Ekim | En Az Bilinen mesajları ve ortak veri ifadeleri |
| `79eb598` | 7 Ekim | Sunucuda En Az Bilinen odası ve botu |
| `eeef981` | 7 Ekim | Uygulamada En Az Bilinen ekranı |
| `251e6c3` | 7 Ekim | Belgeler: En Az Bilinen |
| `a04c987` | 7 Ekim | Açık Artırma kuralları (kural motoru) |
| `df47a2d` | 7 Ekim | Açık Artırma mesajları ve ortak veri ifadeleri |
| `1aece96` | 7 Ekim | Sunucuda Açık Artırma odası ve botu |
| `e46e6d3` | 7 Ekim | Uygulamada Açık Artırma ekranı |
| `9d5b609` | 7 Ekim | Belgeler: Açık Artırma |
| `3a74d81` | 7 Ekim | İlk 10 kuralları (kural motoru) |
| `bb99de2` | 7 Ekim | İlk 10 mesajları ve liste sorguları |
| `7eeddd6` | 7 Ekim | Sunucuda İlk 10 odası ve botu |
| `fe49019` | 7 Ekim | Uygulamada İlk 10 ekranı |
| `756ed64` | 7 Ekim | Zincir ve Kadro Kur mesajlarında adların doğru büyütülmesi |
| `add8884` | 7 Ekim | Belgeler: İlk 10 |
| `ee28abe` | 7 Ekim | Kulüplere katılış ve ayrılış yıllarının uygulama veritabanına eklenmesi |
| `29b0e36` | 7 Ekim | Kariyer Yolu kuralları (kural motoru) |
| `366f15b` | 7 Ekim | Kariyer Yolu mesajları ve kariyer sorguları |
| `f171bd2` | 7 Ekim | Sunucuda Kariyer Yolu odası ve botu |
| `b37d734` | 7 Ekim | Kariyer Yolu'nda 3–8 kulüplü kariyer sınırı |
| `c2ed18f` | 7 Ekim | Uygulamada Kariyer Yolu ekranı |
| `7006644` | 7 Ekim | Belgeler: Kariyer Yolu ve tamamlanan modlar |
| `3a984e4` | 7 Ekim | Arama sonuçlarından bayrağın kaldırılması |
| `5acabd0` | 7 Ekim | İki kişilik modun kaldırılması, ikinci tekil metinler |
| `07b7a54` | 7 Ekim | Sunucuda sıraya girmeden bot maçı (`play-bot`) |
| `4f0d24c` | 7 Ekim | "ONLINE" başlığının Latin büyük harfle kalması |
| `712cc55` | 7 Ekim | Seçilen oyunun listede ortalanması |
| `62cc21a` | 7 Ekim | Her modda Bota karşı girişi |
| `ca5472b` | 7 Ekim | Düello aramasında seçilen kartlar |
| `9df0f31` | 7 Ekim | Kart Düellosu'nda yedi farklı soru |
| `6094ce4` | 7 Ekim | Hangisi Yüksek'te soru türlerinin sırayla dönmesi |
| `c200157` | 7 Ekim | Bağlantı hatasında Tekrar dene |
| `90df859` | 7 Ekim | Belgeler: ilk geri bildirim düzeltmeleri |
| `014ce9b` | 7 Ekim | Puan, seviye, gol ve günlük ödül mesajları |
| `c34ab18` | 7 Ekim | Sunucuda puanlı maçlar, gol cüzdanı ve puana göre eşleştirme |
| `830ec2b` | 7 Ekim | Maçtan çıkış onayı, maç sonunda puan ve gol |
| `1ee955d` | 7 Ekim | Ana ekranda seviye, gol ve günlük ödül |
| `9d089ee` | 7 Ekim | Geçmiş ve istatistik ekranı |
| `ac4a1f7` | 7 Ekim | Belgeler: puan, seviye, gol ve geçmiş ekranı |
| `0e84e2a` | 7 Ekim | Belgeler: gol harcama, satın alma, reklam ve joker kararları |
| `a39cab5` | 7 Ekim | Joker mesajları |
| `80bdec1` | 7 Ekim | Joker için gol düşme ve maçta iki joker sınırı |
| `1089009` | 7 Ekim | Kariyer Yolu, İlk 10 ve Açık Artırma jokerleri |
| `bee12d7` | 7 Ekim | En Az Bilinen ve Zincir jokerleri |
| `07c04f6` | 7 Ekim | Hangisi Yüksek ve Kadro Kur jokerleri |
| `516da65` | 7 Ekim | Kart Düellosu ve XOX jokerleri |
| `d273bf6` | 7 Ekim | Yeniden bağlanınca gönderilen jokerlerin işaretlenmesi |
| `26088cb` | 7 Ekim | Uygulamada joker çubuğu |
| `708e829` | 7 Ekim | Belgeler: jokerler |
| `e277c84` | 7 Ekim | Belgeler: bilinen eksiklerin güncellenmesi |
| `84fc28d` | 7 Ekim | Lider tablosu ve bulmaca mesajları |
| `cc86ef6` | 7 Ekim | Sunucuda lider tablosu ve günün bulmacası |
| `dc701d6` | 7 Ekim | Bulmaca oyuncusunun ilk tahminde sayılması |
| `bf93189` | 7 Ekim | Uygulamada lider tablosu ve bulmaca ekranları |
| `923b92f` | 7 Ekim | Belgeler: lider tablosu ve günün bulmacası |
| `b9014c6` | 8 Ekim | Eğik başlık yazısında son kelimenin satırda kalması |
| `605b402` | 8 Ekim | Oyuncunun her modda solda, skorunun önde olması |
| `3fe58f9` | 8 Ekim | Puansız maç notu |
| `26f1747` | 8 Ekim | Açık Artırma ispatında açık kalan arama ve süre kuralı |
| `b6af49d` | 8 Ekim | İlk 10'da görünür durum satırı ve uzun başlık |
| `ec79b09` | 8 Ekim | Günlük ödülün her ana ekran açılışında ve uygulama öne gelince istenmesi |
| `9bab6ef` | 8 Ekim | Sunucuya ilk bağlantıda erken vazgeçme |
| `744474f` | 8 Ekim | Arkadaş maçından ana ekrana dönüş |
| `4e627bd` | 8 Ekim | Puansız maç notunda mod adı |
| `e880f9d` | 8 Ekim | Arama penceresinde odak ve klavye |
| `2636b4c` | 8 Ekim | XOX'ta rakibin cevabının rakibe ait gösterilmesi |
| `0d106c5` | 8 Ekim | Giriş formlarında eski hatanın silinmesi, şifre kuralı yazısı |
| `b887c09` | 8 Ekim | Boş maç geçmişi yazısı |
| `9543b57` | 8 Ekim | Oda kodunu paylaşma ve odanın oyunu |
| `214360d` | 8 Ekim | Gol yetmeyince joker uyarısı |
| `9bf3142` | 8 Ekim | Belgeler: uçtan uca kullanıcı testi |
| `81f77f5` | 8 Ekim | İlk günlük ödülde hoş geldin hediyesinin işaretlenmesi |
| `24054ad` | 8 Ekim | Dokuz oyunu, puanı ve golü anlatan tanıtım; ilk ödülde hoş geldin hediyesi |
| `b8e990d` | 8 Ekim | Belgeler: tanıtımın yenilenmesi ve kalan kararlar |
| `c542441` | 8 Ekim | Gizli güç puanıyla eşleştirme, düşmeyen seviye |
| `76f5de8` | 8 Ekim | Tanıtımda seviyenin düşmediği |
| `e5cfcd7` | 8 Ekim | Belgeler: gizli güç puanı |
| `dfcd59a` | 8 Ekim | Oyuna özel, hedefe göre bot seviyesi ve kaydı |
| `7d4af49` | 8 Ekim | Komşu zorlukla eşleşme |
| `4d89d1c` | 8 Ekim | Zincir, Açık Artırma ve Kariyer Yolu'nda uzun süreler |
| `1c9f1df` | 8 Ekim | En Az Bilinen'in şimdilik kaldırılması |
| `eec9807` | 8 Ekim | Belgeler: oyun dengesi |
| `2c345f6` | 8 Ekim | ChallengeGoal adı ve ikonu |
| `97c4075` | 8 Ekim | EAS derleme ayarları |
| `c11c49a` | 8 Ekim | Sunucuda hesap silme |
| `2fa9b89` | 8 Ekim | Hesap ekranında hesap silme |
| `8e0ee4a` | 8 Ekim | Canlı ortam dağıtımı, vekile güven |
| `14c32cf` | 8 Ekim | Google ve Apple ile giriş |
| `4d5f60e` | 8 Ekim | Yeni Google ve Apple hesabının bir kerelik kullanıcı adı seçimi (sunucu) |
| `069860d` | 8 Ekim | Kullanıcı adı seçme ekranı |
| `91d1da4` | 8 Ekim | Sunucudan bildirimler |
| `9f5bddb` | 8 Ekim | Cihazın bildirim kaydı ve dokununca yönlendirme |
| `8b4a6b9` | 8 Ekim | Satın almanın Apple ve Google ile doğrulanması, gol paketlerinin bir kez yazılması |
| `0cae329` | 8 Ekim | Gol mağazası ekranı ve ana ekrandan giriş |
| `33132cd` | 8 Ekim | Yayınlanmamış uygulamada App Store sandbox doğrulaması, reddedilen satın almaların günlüğü |
| `f37070b` | 8 Ekim | Mağaza anahtarlarının API kapsayıcısına bağlanması |
| `cd622d4` | 8 Ekim | Ödüllü reklamın imzalı AdMob bildirimiyle yazılması, günlük sınır |
| `ce9298a` | 8 Ekim | `app-ads.txt` |
| `3548d9d` | 8 Ekim | Kullanılmayan mikrofon, arka plan sesi, ekran üstü pencere ve depolama izinlerinin kaldırılması |
| `f084aa3` | 8 Ekim | Mağazada ödüllü reklam satırı, rıza akışı, reklam tercihleri bağlantısı |
| `0a9c423` | 8 Ekim | Gizlilik politikasında bildirim verisi |
| `2f7aa3f` | 8 Ekim | Mağaza görsellerinin üretimi (paket simgeleri, Play simgesi, tanıtım görseli) |
| `8fccd58` | 8 Ekim | Reklam kütüphanesinin Android derleme hatasına çözüm |
| `dcabab7` | 8 Ekim | Google giriş istemcilerinin tek projeye taşınması |
| `8cdaf9b` | 8 Ekim | E-postayla gönderilen kodla şifre sıfırlama (sunucu) |
| `63bb1d2` | 8 Ekim | Şifremi unuttum ekranı |
| `122b66d` | 8 Ekim | Yönetim paneli: anlık ve günlük istatistikler |
| `ae290f1` | 8 Ekim | Bağlantı uyarısı, futbolcu aramada klavye, rakip arama ekranında uyarı metni |
| `21de325` | 8 Ekim | Reklamla puan koruma (sunucu) |
| `dfee472` | 8 Ekim | Sonuç ekranında puan koruma |
| `86c2c8d` | 8 Ekim | Portrelerin yalnızca baş kesimiyle çizilmesi, bulanık kaynak eleği, bilinirlik 20+ |
| `910c175` | 8 Ekim | Üretilmiş kulüp armaları |
| `8b17a16` | 8 Ekim | Armalar, puan koruma ve yeni portre tarzının belgelenmesi |
| `8ca39d9` | 8 Ekim | Yalnızca baş portrelerin kartlara, zincir düğümlerine ve kadro yuvalarına oturtulması |
| `b8c96bd` | 8 Ekim | Mağaza metinleri ve üçüncü cihaz denemesinin kaydı |
| `48094dc` | 8 Ekim | Hesap silinince Apple ile giriş jetonunun iptali |
| `0b02850` | 8 Ekim | Apple jetonu iptalinin belgelenmesi |
| `b729993` | 8 Ekim | Kalıcı oyuncu kimliği kaydı |
| `0681e03` | 8 Ekim | Kimlik kaydının belgelenmesi |
| `77a2a18` | 8 Ekim | Bulmaca yüzde rozetinin bayrağın altına alınması |
| `f2272dc` | 8 Ekim | Emülatör denemelerinin kaydı |
| `85a6f94` | 9 Ekim | Yarım kalan indirmenin portre aşamalarını durdurmaması |
| `c29d573` | 9 Ekim | Portre üretiminin ara durumu |
| `37eb67b` | 9 Ekim | Yeni amblemle uygulama ikonu, mağaza görselleri ve site logosu |
| `ec2b7d5` | 9 Ekim | Yeni ikonun kaydı |
| `90d03ef` | 9 Ekim | Tasarımlı şifre sıfırlama postası |
| `9b11ee1` | 9 Ekim | Sonuç ekranında gol ve kupa sahneleri, yeni gol simgesi |
| `3a774e8` | 9 Ekim | Site başlığında alev animasyonu |
| `c1a35de` | 9 Ekim | Logo animasyonunun kaynağı ve yakalama düzeneği |
| `89de5bd` | 9 Ekim | Site WebP dosyalarının ikili saklanması |
| `9e2b251` | 9 Ekim | Logo animasyonları, gol simgesi ve postanın belgelenmesi |
| `7c1ee09` | 9 Ekim | XOX'ta her maçın bir kazananla bitmesi ve hücre uyarısı |
| `c61da82` | 9 Ekim | Beraberliksiz XOX kuralının belgelenmesi |
| `e7da4cf` | 9 Ekim | Beş oyunda eşit maçın hızlı olana verilmesi |
| `bd6b1c1` | 9 Ekim | Sitede örnek ızgara ve yanlış bilgilerin düzeltilmesi |
| `0761085` | 9 Ekim | Hız kuralı ve site düzeltmelerinin belgelenmesi |
| `0b93f2d` | 9 Ekim | Sitedeki örnek ızgarada futbolcu kartları |
| `5111150` | 9 Ekim | Kalıcı bot kadrosu: geçmiş, puan ve lider tablosu |
| `8287d34` | 9 Ekim | Yapay zekâ rakip açıklaması ve "gerçek rakip" ifadelerinin kaldırılması |
| `5f4afa3` | 9 Ekim | Bot kadrosu ve sitedeki futbolcu kartlarının belgelenmesi |
| `614fc97` | 9 Ekim | Biten portrelerin gözden geçirilmesi |
| `89781af` | 9 Ekim | Tanınmış oyuncular için alternatif Commons fotoğrafı |
| `3c7138e` | 9 Ekim | Alternatif fotoğraf aramasının yeniden çalıştırılabilir olması |
| `c8cdb0f` | 9 Ekim | Elle seçilen portre kaynakları, ret listesi ve üretimin belgelenmesi |
| `5dfbc6e` | 9 Ekim | Yeni portrelerin uygulama veritabanına yazılması |
| `5096927` | 9 Ekim | Onuncu derlemenin ve portre yayınının belgelenmesi |
| `f2d5295` | 9 Ekim | Uygulamada Almanca, İspanyolca, Fransızca ve İtalyanca |
| `16ade6a` | 9 Ekim | Posta ve bildirimlerin dört yeni dile çevrilmesi |
| `3745396` | 9 Ekim | Site ve yasal sayfaların altı dilde yayımlanması |
| `7364a57` | 9 Ekim | Beş dilin Vikipedi okunmalarıyla sıralanan uluslararası pazar |
| `4ab07b2` | 9 Ekim | Portre hedeflerinin pazarlar arasındaki en yüksek bilinirliğe göre seçilmesi |
| `a0d89c0` | 9 Ekim | Uluslararası pazarın ve altı dildeki adların uygulama veritabanına yazılması |
| `fab1f54` | 9 Ekim | Dört yeni dilin ve uluslararası pazarın belgelenmesi |
| `16e6bc6` | 9 Ekim | Bot kadrosunun pazar başına kalması kararı |
| `4cd99d5` | 9 Ekim | Kare kare tanıtım videosu ve akış görseli üreteci |
| `d9b523f` | 9 Ekim | On birinci derleme, altı dilin yayını ve tanıtım malzemesinin belgelenmesi |
| `a60bf84` | 9 Ekim | Açılışta güncelleme uyarısı ve mağaza bağlantısı |
| `3f80f6d` | 9 Ekim | Dört oyunun oynanışını gösteren 59 saniyelik kurgu ve "zorunlu reklam yok" açılışı |
| `6432fbb` | 9 Ekim | Güncelleme uyarısının ve uzun tanıtım videosunun belgelenmesi |
| `6a5923e` | 9 Ekim | Güncelleme ekranının zorunlu olması |
| `177e6d7` | 9 Ekim | Gerçek ekranlardan mağaza görselleri üreteci |
| `4c85bb2` | 9 Ekim | Tanıtım videolarına eşzamanlı ses efektleri ve mağaza görsellerinin belgelenmesi |
| `9fab201` | 9 Ekim | Mağaza metinlerinin "zorunlu reklam yok" sözüyle başlaması |
| `9acb376` | 9 Ekim | Günün bulmacasında tekil biçimler ve altı dilin iOS'a tanıtılması |
| `21ead30` | 9 Ekim | App Store'a gönderim ayarı |
| `9545393` | 9 Ekim | Özellik grafiğinin yüksek tuvallerde boşluk bırakması |
| `8129ae0` | 9 Ekim | Mağaza başvurularının ve iOS derlemesinin belgelenmesi |
| `a071ef5` | 9 Ekim | iOS arama klavyesi ve düello yerleşimi düzeltmeleri; gizlilik bağlantıları, bildirim anahtarı ve ad süzgeci |
| `9a9b42b` | 9 Ekim | App Store yönerge taramasının belgelenmesi |
| `e265391` | 9 Ekim | iOS izleme izni metninin Android kaynaklarının dışında tutulması |
| `ca5a5a2` | 9 Ekim | Düşen Android derlemesinin, düzeltmesinin ve yeni derlemelerin belgelenmesi |
| `45dd8e3` | 10 Ekim | App Store Connect beyanlarının belgelenmesi |
| `9e11083` | 10 Ekim | Sunucu kapasitesi ölçümünün belgelenmesi |
| `4dd4660` | 10 Ekim | Site SSS'sinde ve mağaza metinlerinde rakip ve çevrimdışı cevaplarının yeniden yazılması |
| `4369555` | 10 Ekim | Yönetim panelinden bütün cihazlara bildirim gönderme |
| `ab7eed5` | 12 Ekim | Vikipedi güncel kadrolarının veri hattına kaynak olarak eklenmesi |
| `d9e413f` | 12 Ekim | Futbol veritabanının sunucudan indirilebilmesi ve imajın dışına alınması |
| `d2df962` | 12 Ekim | Açılışta veri farkının mağaza güncellemesi yerine indirmeyle çözülmesi |
| `2e17a05` | 12 Ekim | Yaz transfer dönemini içeren uygulama veritabanı |
| `4d44089` | 12 Ekim | Kadro Kur ve Zincir ekranlarının kısa telefonlara sığdırılması |
| `3db874c` | 12 Ekim | Yerel Android derleme betiği |
| `c4c38d7` | 12 Ekim | Site üretimi için three.js ve esbuild |
| `dcff505` | 12 Ekim | Ana sayfanın three.js sahnesiyle ve tek şablondan yeniden kurulması |
