import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "tr" | "en" | "de";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  tr: {
    // Navbar
    "nav.howItWorks": "Nasıl çalışır?",
    "nav.hours": "Fırsat saatleri",
    "nav.business": "İşletmeler",
    "nav.faq": "SSS",
    "nav.businessRegister": "İşletme kaydı",
    "nav.businessLogin": "İşletme girişi",
    "nav.download": "Uygulamayı indir",
    "nav.menu": "Menüyü aç/kapat",
    "nav.privacy": "Gizlilik Politikası",
    "nav.terms": "Kullanım Koşulları",

    // Store badges
    "store.appStore": "App Store'dan indir",
    "store.googlePlay": "Google Play'den indir",

    // Hero
    "hero.eyebrow": "Antalya'nın anlık indirim uygulaması",
    "hero.title1": "Kasada okut,",
    "hero.title2": "anında kazan.",
    "hero.subtitle": "Konyaaltı'ndan Lara'ya kafe, restoran ve daha fazlasında saate özel indirimler. Fırsatı seç, QR kodunu kasada okut; indirim ödemene anında yansısın.",
    "hero.forBusiness": "İşletmeler için",
    "hero.stat1.qualifier": "'a varan",
    "hero.stat1.label": "saate özel indirim",
    "hero.stat2.label": "Antalya'da anlaşmalı işletme",
    "hero.stat3.value": "Ücretsiz",
    "hero.stat3.label": "iOS ve Android'de",

    // Phone mockup
    "phone.label": "diKey uygulamasının etkileşimli önizlemesi",
    "phone.location": "Konyaaltı, Antalya",
    "phone.all": "Tümü",
    "phone.useQr": "QR ile kullan",
    "phone.showAtCheckout": "Kasada okut",
    "phone.qrHint": "Ödemeden önce kasiyere göster; indirim ödemene uygulanır.",
    "phone.scanning": "Kasada okutuluyor…",
    "phone.scanned": "Okutuldu, indirimin hazır!",
    "phone.applied": "İndirim uygulandı",
    "phone.back": "Geri",
    "phone.bubble": "Sen nerede, indirim orada!",
    "phone.sea": "AKDENİZ",

    // Categories
    "category.cafe": "Kafe & Kahvaltı",
    "category.restaurant": "Restoran",
    "category.dessert": "Tatlı & Dondurma",
    "category.spa": "Spa & Güzellik",
    "category.fitness": "Spor",
    "category.pet": "Evcil Dostlar",
    "category.flowers": "Çiçek",
    "category.stationery": "Kırtasiye",
    "category.hotel": "Otel",
    "category.butcher": "Kasap",
    "category.pub": "Pub",

    // Partner strip
    "partners.title": "Antalya'da diKey'li işletmelerden bazıları",

    // How it works
    "how.eyebrow": "Nasıl çalışır?",
    "how.title": "Üç adımda indirim.",
    "how.subtitle": "Kupon kodu ezberlemek yok. Telefonun ve bir QR kodu yeter.",
    "how.s1.title": "Fırsatı bul",
    "how.s1.desc": "Uygulamayı aç; konumuna ve saate göre yakınındaki indirimleri haritada gör.",
    "how.s2.title": "Kasada QR'ı okut",
    "how.s2.desc": "Ödemeden önce diKey indirimini kullanacağını söyle ve QR kodunu kasada okut.",
    "how.s3.title": "İndirim anında düşsün",
    "how.s3.desc": "İndirim ödemene hemen uygulanır; ödemeni her zamanki gibi işletmeye yaparsın.",

    // Marquee (lines from diKey's own campaign visuals)
    "marquee.1": "Her saat bir fırsat",
    "marquee.2": "Sen nerede, indirim orada!",
    "marquee.3": "Fırsat saatlerini yakala",
    "marquee.4": "Kasada okut, anında kazan",

    // Deal hours timeline
    "hours.eyebrow": "Fırsat saatleri",
    "hours.title": "Saati kaydır, açık fırsatları gör.",
    "hours.subtitle": "İşletmeler sakin saatlerini indirime çevirir; sen de doğru saatte doğru yerde olursun.",
    "hours.live": "Canlı · Antalya saati",
    "hours.night": "Antalya'da şu an gece · öğlene göz at",
    "hours.selected": "Seçtiğin saat",
    "hours.now": "Şimdi",
    "hours.slider": "Saat seç",
    "hours.openAt": "Bu saatte açık",
    "hours.openCount": "{count} fırsat",
    "hours.openCountOne": "1 fırsat",
    "hours.openNone": "Açık fırsat yok",
    "hours.openNoneHint": "Kaydırmaya devam et; gün boyu yeni fırsatlar açılıyor.",
    "hours.ends": "Bitiş {time}",
    "hours.footnote": "Saatler ve oranlar örnektir; güncel fırsatları uygulamada görebilirsin.",

    // Categories bento
    "pocket.eyebrow": "Kategoriler",
    "pocket.title1": "di",
    "pocket.titleK": "K",
    "pocket.title2": "ey her cebe lazım.",
    "pocket.subtitle": "Kahvaltıdan spora, çiçekçiden kırtasiyeye: farklı ihtiyaçlar için saate özel indirimler.",
    "pocket.imageAlt": "diKey uygulamasında işletme sayfası, QR kodu ve fırsat saatleri",
    "pocket.imageCaption": "İşletmenin fırsat saatleri ve QR kodun tek ekranda.",
    "pocket.more.title": "Ve fazlası.",
    "pocket.more.desc": "Çiçekçiden otele, kırtasiyeden kasaba; diKey ağı Antalya'da büyümeye devam ediyor.",

    // Campaigns
    "ads.eyebrow": "Kampanyalar",
    "ads.title": "Sen nerede, indirim orada.",
    "ads.subtitle": "Spor salonlarından spalara, petshoplardan restoranlara: şehrin dört bir yanından diKey kampanyaları.",
    "ads.prev": "Önceki kampanya",
    "ads.next": "Sonraki kampanya",
    "ads.alt": "diKey kampanya görseli",

    // For businesses (claims taken from diKey's campaign visuals)
    "biz.eyebrow": "İşletmeler için",
    "biz.title": "Sakin saatlerini dolu masalara çevir.",
    "biz.subtitle": "Fırsat saatlerini sen belirle, diKey kullanıcıları seni haritada bulsun. Müşterinin QR kodunu okut, indirim anında uygulansın.",
    "biz.p1.title": "Komisyon ve ekstra ücret yok",
    "biz.p1.desc": "Kazancından pay alınmaz, sürpriz ücretlerle karşılaşmazsın.",
    "biz.p2.title": "Saatleri sen yönet",
    "biz.p2.desc": "İndirimi yalnızca istediğin saatlerde aç; boş saatleri gelire çevir.",
    "biz.p3.title": "Kasada tek okutma",
    "biz.p3.desc": "Müşterinin QR kodunu okut, indirim anında uygulansın.",
    "biz.p4.title": "Binlerce kullanıcıya ulaş",
    "biz.p4.desc": "Yakınındaki diKey kullanıcıları işletmeni haritada görür.",
    "biz.register": "İşletmeni kaydet",
    "biz.login": "İşletme girişi",
    "biz.panel.title": "Fırsat saatini oluştur",
    "biz.panel.live": "Canlı önizleme",
    "biz.panel.rate": "İndirim oranı",
    "biz.panel.window": "Saat aralığı",
    "biz.panel.preview": "Kullanıcılar böyle görür",
    "biz.panel.venue": "Senin işletmen",

    // Trust (backed by the privacy policy and terms of use)
    "trust.title": "Güvenle kullan",
    "trust.p1.title": "KVKK'ya uygun veri işleme",
    "trust.p1.desc": "Kişisel verilerin 6698 sayılı KVKK kapsamında işlenir.",
    "trust.p2.title": "Ödeme diKey'den geçmez",
    "trust.p2.desc": "Ödemeni her zamanki gibi doğrudan işletmeye yaparsın.",
    "trust.p3.title": "Hesabını istediğin an sil",
    "trust.p3.desc": "Uygulamada Ayarlar > Hesap > Hesabı Sil adımlarıyla ya da bize e-posta göndererek.",

    // FAQ
    "faq.eyebrow": "SSS",
    "faq.title": "Sıkça sorulanlar",
    "faq.subtitle": "Aradığını bulamazsan bize yaz:",
    "faq.q1": "diKey nedir?",
    "faq.a1": "diKey, Antalya'daki anlaşmalı işletmelerin belirli saatlerde sunduğu indirimleri tek uygulamada toplayan bir fırsat platformudur. İşletmeler sakin saatlerini değerlendirir; sen de yakınındaki fırsatları keşfedip kasada QR kodunla indirim alırsın.",
    "faq.q2": "İndirimi kasada nasıl kullanırım?",
    "faq.a2": "Uygulamada fırsatı seç ve ödeme yapmadan önce işletmeye diKey indirimini kullanacağını söyle. QR kodun kasada okutulduğunda indirim, fırsatın geçerli olduğu saatlerde ödemene uygulanır.",
    "faq.q3": "diKey ücretli mi?",
    "faq.a3": "diKey'i App Store ve Google Play'den ücretsiz indirebilirsin. diKey üzerinden ödeme alınmaz; ödemeni her zamanki gibi doğrudan işletmeye yaparsın.",
    "faq.q4": "Gizlilik ve KVKK hakkında bilgi alabilir miyim?",
    "faq.a4": "Kişisel verilerin 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında işlenir. Hangi verilerin hangi amaçla işlendiğini ve haklarını {privacyLink} içinde bulabilirsin. Uygulamanın kullanım şartları için {termsLink} sayfasına göz atabilirsin.",
    "faq.privacyLinkText": "Gizlilik Politikası",
    "faq.termsLinkText": "Kullanım Koşulları",
    "faq.q5": "Hesabımı nasıl silebilirim?",
    "faq.a5": "Hesabını silmek için uygulamadaki Ayarlar > Hesap > Hesabı Sil seçeneğini kullanabilirsin. Dilersen info@dikey.app adresine e-posta göndererek de hesap silme talebinde bulunabilirsin. İşlem 48 saat içinde tamamlanır.",

    // CTA
    "cta.title": "Bir sonraki kahven indirimli olsun.",
    "cta.subtitle": "diKey'i ücretsiz indir, yakınındaki fırsat saatlerini kaçırma.",

    // Footer
    "footer.tagline": "Antalya'nın anlık indirim uygulaması. Doğru saatte, doğru yerde, daha az öde.",
    "footer.explore": "Keşfet",
    "footer.business": "İşletmeler",
    "footer.legal": "Yasal",
    "footer.contact": "İletişim",
    "footer.location": "Konyaaltı / Antalya",
    "footer.copyright": "© {year} DiscounTurkey İnternet Hizmetleri İletişim ve Pazarlama A.Ş. Tüm hakları saklıdır.",

    // 404
    "notFound.title": "Bu fırsat kaçmış gibi görünüyor.",
    "notFound.desc": "Aradığın sayfa taşınmış ya da hiç var olmamış olabilir. Güncel fırsatlar ana sayfada.",
    "notFound.cta": "Ana sayfaya dön",

    // Privacy Policy
    "privacy.title": "Gizlilik Politikası",
    "privacy.lastUpdated": "Son güncelleme: 2025",
    "privacy.content": "GİZLİLİK POLİTİKASI VE AYDINLATMA METNİ\n\nYürürlük Tarihi: 06.08.2025\n\nVeri Sorumlusu: Discounturkey İnternet Hizmetler İletişim Pazarlama Anonim Şirketi.\n\n \n1. diKey NEDİR?\n\ndiKey uygulaması; bunlarla sınırlı olmaksızın cafe, restoran, plaj, mağaza ve diğer hizmet sektörleri gibi yerli ve global işletmelere özel geliştirilmiş dijital bir indirim platformdur. İşletmelerin kampanya ve indirim tekliflerini kullanıcılarla paylaşmasına olanak tanır.\n\n \n2. GİZLİLİK POLİTİKASI VE AYDINLATMA METNİ’NİN AMACI\n\nİşbu Gizlilik Politikası ve Aydınlatma Metni ile DiscounTurkey İnternet Hizmetleri İletişim ve Pazarlama A.Ş. (“diKey”)’in faaliyet gösterdiği her türlü mecradaki ziyaretçilerimize/kullanıcılarımıza ait özel ve genel nitelikli kişisel veriler 6698 Sayılı Kişisel Verilerin Korunması Kanununa, Kanun’a bağlı yürürlüğe koyulan ve koyulacak düzenlemelere (yönetmelik, tebliğ, genelge vb.) ve bağlayıcı nitelikteki Kişisel Verileri Koruma Kurulu tarafından alınmış ve alınacak kararlara uygun olarak işlenecek, saklanacak ve veri sahibi tarafından talep edildiğinde silinecektir. Kişisel verilerin alınma ve işlenme usulü dahil veri sahiplerinin yasal hakları aşağıda açıklanmıştır. İşbu Gizlilik Politikası ve Aydınlatma Metni, Dikey uygulamasına kayıt olan gerçek ve tüzel kişi kullanıcılar adına hazırlanmıştır.\n\n3. diKey’ in SORUMLULUKLARI\n\n6698 sayılı Kişisel Verilerin Korunması Kanunu’nun (“Kanun”) 3. Maddesi uyarınca kişisel veri, kimliği belirli veya belirlenebilir gerçek kişiye ilişkin her türlü bilgiyi ifade etmektedir. diKey 6698 sayılı Kişisel Verilerin Korunması Kanunu uyarınca “veri sorumlusu” sıfatıyla kişisel verilerinizi Kanuna uygun olarak kaydedecek, işleyecek, saklayacak, güncelleyecek, üçüncü kişilere aktarabilecektir.\n\nToplanan kişisel verileriniz, diKey tarafından Kanunun 4. 5. ve 6. Maddelerinde belirtilen, hukuka ve dürüstlük kurallarına uygun, doğru, belirli, açık ve meşru amaçlar için, işlendikleri amaçlarla bağlantılı, sınırlı ve ölçülü bir biçimde, ilgili mevzuatta öngörülen veya işlendikleri amaç için gerekli olan süre kadar muhafaza edilme şartlarına uygun bir şekilde, aşağıdaki amaçlarla işlenebilecektir;\n\n• 6698 Sayılı Kişisel Verilerin Korunması Kanununda ve bu Kanuna bağlı çıkarılan düzenlemelerde belirtilen yükümlülüklerimizin yerine getirilmesi,\n• diKey tarafından icra edilen faaliyetlerin Kanuna ve diKey politikalarına uygun şekilde yürütülebilmesi,\n• Ürün/hizmet teklifi, her türlü bilgilendirme, reklam-tanıtım, promosyon, satış ve pazarlama faaliyetlerinin gerçekleştirilebilmesi,\n• İlgili diKey birimleri tarafından müşteri siparişlerinin veya taleplerinin hazırlanması, teslimi ve diğer gerekli tüm süreçlerin yürütülebilmesi,\n• diKey’in kullanıcılarıyla kuracağı sözleşmeler veya bu sözleşmelerin ifasıyla doğrudan ilgili olması nedeniyle,\n• diKey tarafından kullanıcılara tesis edilecek hakların tesisi, kullanılması veya korunması amacıyla,\n• diKey’ in ticari ve iş stratejilerinin belirlenmesi ve uygulanması amaçları ile işlenebilecektir.\ndiKey’ e üye olmanız, platformu kullanmanız, diKey web sitesi veya uygulamalarını ziyaret etmeniz halinde diKey tarafından kimlik bilgileriniz ve diKey ile paylaşmış olduğunuz kişisel verileriniz diKey tarafından e-posta, telefon, internet sitesi, muhtelif sözleşmeler, kâğıt ortamında veya elektronik ortamda tutulan formlar gibi vasıtalar ile otomatik ve otomatik olmayan yöntemlerle Kanunun 5. ve 6. maddelerine uygun şekilde toplanıp, işlenebilecektir.\n\n \n4. KİŞİSEL VERİLERİN AKTARILMASI\n\ndiKey tarafından toplanan kişisel veriler, Kanunun 8 ve 9. maddelerinde belirtilen şartlara uygun olarak iş ilişkisi içerisinde bulunulan kişilere, iş ortaklarına, kanunen yetkili kurum ve kuruluşlara aktarılabilecektir.\n\n \n5. VERİ SAHİPLERİNİN KANUN KAPSAMINDAKİ HAKLARI\n\nDilediğiniz zaman diKey’ e yazılı olarak başvurarak kişisel verilerinizin;\n\n• İşlenip işlenmediğini, işlenme amacını ve amacına uygun kullanıp kullanılmadığını öğrenebilir ve işlenmiş ise bu konuda bilgi isteyebilir,\n• Kanuna uygun olarak yurt içinde ve yurt dışında bilgilerinizin paylaşıldığı üçüncü kişileri öğrenebilir,\n• Bilgilerinizin eksik ya da hatalı işlendiğini düşünüyorsanız düzeltilmesini isteyebilir,\n• Kanunun 7. Maddesinde öngörülen şartlar çerçevesinde bilgilerinizin silinmesini ya da yok edilmesini talep edebilir,\n• Bilgilerinizin, otomatik sistemler ile analiz edilmesi nedeniyle aleyhinize bir sonucun ortaya çıkmasına itiraz edebilir veya Kanuna aykırı olarak kaydedildiğini veya kullanıldığını düşünüyorsanız ve bu sebeple zarara uğramışsanız zararın giderilmesini talep edebilirsiniz.\nKişisel veri sahipleri, Kanunun 11. Maddesinde belirtilen hak ve taleplerini info@dikey.app mail adresimize elektronik posta yoluyla veya “Altınkum Mah. 423. Sk. Kaya Plaza No:35 İç Kapı No:4 Konyaaltı/ANTALYA” adresindeki şirket merkezimize posta yoluyla iletebilirler. Tarafımıza usulüne uygun olarak iletilen talepleriniz Kanunun 13. Maddesi gereğince en geç otuz gün içerisinde ücretsiz olarak sonuçlandırılacaktır. Başvuruya verilen cevabın ayrı bir maliyet gerektirmesi halinde, Kişisel Verileri Koruma Kurulunca belirlenen tarifedeki ücretler talep edilebilir.\n\n6. DEĞİŞİKLİK HAKKI\n\nDikey, işbu Gizlilik Politikası ve Aydınlatma Metninde mevzuat veya hizmet koşullarına göre değişiklik yapma hakkını saklı tutar. Güncel sürüm, mobil uygulama veya resmi internet sitesi üzerinden yayımlanır.\n\n \n7. İLETİŞİM\n\nE-posta: info@dikey.app\n\nAdres: Altınkum Mah. 423. Sk. Kaya Plaza No:35 İç Kapı No:4 Konyaaltı/ANTALYA\n \nUnvan: Discounturkey İnternet Hizmetleri İletişim ve Pazarlama A.Ş\n\nVergi No: 3011284995",
    "privacy.backToHome": "Ana sayfaya dön",
    
    // Terms of Use
    "terms.title": "Kullanım Koşulları",
    "terms.lastUpdated": "Son güncelleme: 2025",
    "terms.content": "KULLANIM KOŞULLARI\n\n \n\nYürürlük Tarihi: 06.08.2025\n\n \n\nBu Kullanım Koşulları (\"Koşullar\"), diKey Mobil Uygulamasını (\"Uygulama\") kullanmadan önce dikkatlice okunmalıdır. Uygulama, DiscounTurkey İnternet Hizmetleri İletişim ve Pazarlama A.Ş. (\"diKey\") tarafından geliştirilmiş ve sunulmuştur. Uygulama üzerinde her türlü kullanım ve tasarruf yetkisi \"diKey\" e aittir.\n\n\nKullanıcı, uygulamaya giriş yaparak ve/veya üye olarak Kullanım Sözleşmesi'nin tamamını okuduğunu, içeriğini bütünü ile anladığını ve tüm hükümlerini onayladığını ve ayrıca uygulamada belirtilen diğer koşullara ve yürürlükteki mevzuata uygun davranacağını kabul ve beyan eder.\n\n \n\n1. Hizmetin Tanımı\n\ndiKey, kullanıcıların iş birliği yapılan markalardan ve işletmelerden çeşitli ürün ve hizmetlerde indirimler almasını sağlayan bir mobil uygulamadır. diKey, kullanıcıya özel promosyonlar, kampanyalar ve dijital kuponlar sunabilir.\n\n \n\n2. Kullanıcı Koşulları\n\nUygulamayı kullanabilmek için aşağıdaki şartların karşılanması gerekmektedir. Kullanıcının;\n\n• En az 18 yaşında olması veya yasal vasisinin izniyle kullanması,\n• Doğru, güncel ve eksiksiz kullanıcı bilgileri sağlaması,\n• Uygulamanın yalnızca yasal amaçlarla kullanılması gerekmektedir.\n \n\n3. Hesap Oluşturma ve Güvenlik\n\nUygulamayı kullanmak için işbu Kullanım Koşulları kabul edilerek bir kullanıcı hesabı oluşturulması gerekmektedir. Kullanıcı bilgilerinin gizliliğini korumak kullanıcının sorumluluğundadır. Kullanıcı hesabıyla yapılan tüm işlemlerden münferiden kullanıcılar sorumlu olacaktır.\n\ndiKey uygulamasına üye olurken doğru ve güncel bilgilerin verilmesi kullanıcıların sorumluluğundadır. Kullanıcı hatasından kaynaklı bilgiler nedeniyle doğabilecek erişim ve kullanım sorunlarından diKey' in hiçbir sorumluluğu bulunmamaktadır.\n\ndiKey tarafından uygulama aracılığıyla verilmekte olan hizmetler, Tüketici Hukuku mevzuatında tanımlanmış olan uygulama üzerinden sunacağı hizmetler genel itibariyle Tüketici Hukuku mevzuatında tanımlanan elektronik ticaretten ibarettir. Kullanıcılar uygulama kullanımı kapsamında kendisinin belirleyeceği bir \"şifre\" ye sahip olur. Kayıt sırasında Kullanıcı tarafından yazılan e-mail adresi Kullanıcı' ya özeldir ve tek üyelik oluşturma imkanına sahiptir; aynı e-mail adresi ile iki farklı Kullanıcı yaratılamaz. \"Şifre\" sadece Kullanıcı tarafından bilinir. Kullanıcı dilediği zaman şifresini değiştirebilir. Şifre'nin seçimi ve korunması tamamı ile kullanıcının sorumluluğundadır. diKey, şifre kullanımından doğacak problemlerden sorumluluk kabul etmemektedir.\n\n \n\n4. İndirimler ve Kampanyalar\n\ndiKey uygulaması yalnızca anlaşmalı işletmeler tarafından sağlanacak kampanyaların kullanıcılar adına tanımlanmasına fayda sağlayacak olup, diKey uygulaması üzerinden herhangi bir siparişte bulunulması veya herhangi bir şekilde ödeme gerçekleştirilmesi mümkün değildir.\n\n• diKey üzerinden sunulan indirimler belirli sürelerle ve işletmelerin koşullarına bağlıdır.\n• Her indirim, sadece belirtilen lokasyonlarda ve sürelerde geçerlidir.\n• diKey, kampanyaları önceden haber vermeksizin değiştirme, durdurma veya sonlandırma hakkını saklı tutar.\n• Kullanıcılar diKey' in sağlamış olduğu kampanyalara katılımlarını iptal edebilirler. Bu kapsamda katılımın iptali veya süresinde kullanılmaması halinde ilgili işletmeler kendi inisiyatiflerine göre kullanıcıları aynı kampanyadan belirli bir süre boyunca tekrar yararlandırmayabilirler.\n• Kullanıcıların kampanyalara katılımı, herhangi bir ürün veya hizmet için rezervasyon anlamına gelmemektedir. Bu kapsamda ilgili işletmeler ve diKey, kullanıcılara belirtilen tarih ve saatte ilgili ürün veya hizmetin kesinlikle sunulacağı garantisi vermemektedir.\n• İş birliği yapılan işletmeler ve markalar, kampanyaların kullanımına dair ek şartlar belirleyebilir.\n• İlgili işletmelerde kullanılacak kampanyalar tek bir harcama için kullanılabilir. Kampanyalar, doğrudan veya dolaylı olarak farklı harcamalar ile birleştirilerek veya birden fazla üyelik üzerinden toplu şekilde kullanılamaz.\n• Kampanyadan faydalanmak isteyen kullanıcının harcama yapmadan önce ilgili işletmeye kampanya hakkında bilgi paylaşımı yapması gerekmektedir. Aksi takdirde kullanıcı kampanyadan faydalanamayabilir.\n \n\n5. Üçüncü Taraf Hizmetler\n\ndiKey, üçüncü taraf işletmelerle iş birliği yaparak indirim sağlar. Bu üçüncü tarafların sunduğu ürün ve hizmetlerin kalitesi, güvenliği veya uygunluğuna dair herhangi bir garanti verilmemektedir. Satın alınan ürün ve hizmetlerden doğan sorunlardan ilgili işletme sorumludur.\n\n \n\n6. Kullanıcı Sorumlulukları\n\nKullanıcılar, yalnızca hukuka uygun ve şahsi amaçlarla uygulama üzerinde işlem yapabilirler. Kullanıcıların, uygulama dâhilinde yaptığı her işlem ve eylemdeki hukuki ve cezai sorumlulukları kendilerine aittir. Kullanıcının diKey uygulamasına kaydolurken vermiş olduğu bilgilerin tamamı o kullanıcıya özgüdür. Kullanıcı uygulamaya kaydolurken doğru bilgileri girmekle yükümlüdür. Kullanıcının yanlış bilgiler ile kaydolması halinde yaşanabilecek herhangi bir giriş sorunundan diKey hiçbir şekilde sorumlu değildir.\n\nKullanıcı bilgilerinin güvenliğinden münferiden kullanıcı sorumlu olup bu bilgilerin üçüncü kişilerin eline geçmesi nedeniyle kullanıcının uğrayabileceği zararlardan diKey' in sorumluluğu bulunmayacaktır. Kullanıcının böyle bir durumdan şüphelenmesi halinde diKey ile derhal yazılı olarak irtibata geçmesi gerekmektedir.\n\nKullanıcının sorumlulukları;\n\n• Uygulamayı kötüye kullanmamak (örneğin sahte hesap açmak, kampanyaları hileli yollarla kullanmak),\n• Diğer kullanıcıların deneyimini olumsuz etkileyecek davranışlarda bulunmamak,\n• Uygulamanın güvenliğini, İşletmeleri ve üçüncü kişileri tehlikeye atacak girişimlerde bulunmamak,\n• diKey tarafından, geçici olarak üyelikten uzaklaştırılmış veya üyelikten süresiz yasaklanmış olmamak,\n• diKey uygulamasını değiştirmemek, sistem protokollerini ihlal etmemek, zararlı yazılım yüklememek, tersine mühendislik uygulamamak veya herhangi bir yasa dışı müdahaleye teşebbüs etmemek,\n \n• diKey uygulamasını yalnızca şahsi amaçlarla kullanmak, diKey uygulaması ticari amaçlarla kullanmamak,\n \n\n• diKey uygulamasını kullanmak için gerekli olan internet bağlantısı, hücresel veri vb. teknik altyapıyı sağlamak ve gereken veri iletim maliyetini üstlenmek,\n \n\n• Uygulamaya ait yazılım güncellemelerini takip edip uygulamak.\n \nKullanıcı bunlarla sınırlı olmaksızın yukarıda belirtilen sorumluluklarının ihlali halinde diKey' in herhangi bir zarara uğraması halinde uğranılan tüm zararlardan sorumlu olacak ve bu zararları derhal giderecektir.\n \n\n7. Fikri Mülkiyet Hakları\n\nBu uygulamada bulunan bilgiler, yazılar, resimler, markalar, slogan ve diğer işaretler ile sair sınaî ve fikri mülkiyet haklarına ilişkin bilgilerin korunmasına yönelik programlarla, sayfa düzeni ve uygulamanın sunumu, her türlü Fikri Mülkiyet hakkı münferiden \"diKey\" in mülkiyetindedir. Bu uygulamadaki bilgilerin ya da uygulama sayfalarına ilişkin her tür veri tabanı, web sitesi, software kodları ile html kodu ve diğer kodlar uygulama içeriğinde bulunan ürünlerin, tasarımların, resimlerin, metinlerin, görsel, işitsel imgelerin, video kliplerin, dosyaların, katalogların ve listelerin kısmen ya da tamamen kopyalanması, değiştirilmesi, yayınlanması, online ya da diğer bir medya kullanılmak suretiyle gönderimi, dağıtımı, satılması yasaktır. Kullanıcılar, yukarıda sayılan ve bunlarla sınırlı olmayan uygulama yazılım, donanım ve içeriğini çoğaltmayacağını, kopyalamayacağını, dağıtmayacağını, işlemeyeceğini gerek bu eylemleri ile gerekse de başka yollarla \"diKey\" ile doğrudan ve/veya dolaylı olarak rekabete girmeyeceğini kabul ve taahhüt etmektedir.\n\nKullanıcı, diKey hizmetlerini, bilgilerini ve telif haklarına tâbi çalışmalarını yeniden satmak, işlemek, paylaşmak, dağıtmak, sergilemek veya başkasının diKey hizmetlerine erişmesi veya kullanmasına izin vermek hakkına sahip değildir. Bu sayfadaki bilgilerin kısmen kopyalanması, basılması, işlenmesi, dağıtılması, çoğaltılması, sergilenmesi ancak ticari olmayan kişisel ihtiyaçlar için ve diKey' in yazılı izni ile mümkündür. diKey markası, logosu, uygulama arayüzü ve içerikleri diKey' e aittir. Herhangi bir içerik izinsiz kopyalanamaz, dağıtılamaz veya ticari amaçla kullanılamaz.\n\n \n\n8. Gizlilik ve Kişisel Veriler\n\ndiKey, kullanıcıların kişisel verilerini [KVKK / GDPR] kapsamına uygun olarak işler. Gizlilik Politikamızda, hangi verilerin nasıl toplandığı ve işlendiği detaylı olarak açıklanmıştır. Uygulamayı kullanarak bu politikayı kabul etmiş sayılırsınız.\n\n \n\n9. Sorumluluğun Sınırlandırılması\n\ndiKey, uygulamanın kesintisiz, hatasız veya güvenli olacağını garanti etmez. Kullanıcının uğrayabileceği doğrudan veya dolaylı zararlardan, uygulamanın kullanımından kaynaklanan veri kayıplarından veya teknik arızalardan sorumlu değildir.\n\n \n\n11. Koşullarda Değişiklik Hakkı\n\nİşbu kullanım koşullarını diKey gerektiği zaman değiştirebilir. Bu değişiklikler düzenli olarak uygulamada yayınlanır ve aynı tarihten itibaren geçerli olur. Uygulama hizmetlerinden yararlanan ve uygulamaya erişim sağlayan her gerçek ve tüzel kişi, diKey tarafından işbu kullanım koşulları hükümlerinde yapılan her değişikliği, önceden kabul etmiş sayılmaktadır. \n\n \n\n12. Devir \n\n\ndiKey, bu Sözleşmeyi bildirimsiz olarak istediği zaman kısmen veya bütünüyle devredebilir. Kullanıcı ise diKey' in yazılı onayı olmadan, Kullanıcı Sözleşmesi kapsamındaki hak ve yükümlülüklerini, kısmen veya tamamen, herhangi bir üçüncü kişiye devredemez. \n\n \n\n \n\n13. Mücbir Sebepler \n\n\nHukuken mücbir sebep sayılan tüm durumlarda, diKey bu Sözleşme' den kaynaklanan yükümlülüklerini geç ifa etmekten veya ifa etmemekten dolayı yükümlü değildir. Bu ve bunun gibi durumlar, diKey açısından, gecikme veya ifa etmeme veya temerrüt addedilmeyecek veya bu durumlar için diKey' in herhangi bir tazminat yükümlülüğü doğmayacaktır. \n\n14. Uygulanacak Hukuk ve Yetki\n\nBu Koşullar Türkiye Cumhuriyeti kanunlarına tabi olacaktır. Taraflar arasında çıkabilecek uyuşmazlıklarda Antalya Mahkemeleri ve İcra Daireleri yetkilidir.\n\n \n\n15. Sözleşmenin Sona Ermesi ve Fesih\n\n\nBu Sözleşme, Kullanıcı uygulamaya giriş yaptığı ve/veya üye olduğu sürece yürürlükte kalacak ve Taraflar arası hüküm ve sonuçlarını doğurmaya devam edecektir. Kullanıcının üyelik süresinin dolması veya geçici veya kalıcı olarak üyeliğinin durdurulması hallerinde sona ermiş sayılacaktır.\n\ndiKey, Kullanıcıların işbu Kullanıcı Sözleşmesi'ni ve/veya uygulama içinde yer alan Kullanıcının, üyeliğe ve hizmetlere ilişkin benzeri kuralları ihlal etmeleri durumunda Kullanıcı Sözleşmesi'ni tek taraflı olarak feshedebilecek ve Kullanıcılar, fesih sebebiyle, diKey' in uğradığı doğrudan veya dolaylı tüm zararları tazmin etmekle yükümlü olacaktır.\n\nYürürlükte bulunan ilgili mevzuatlara ve işbu Kullanım Koşullarına aykırı kullanım olması halinde diKey' in kullanıcı üyeliğini iptal etme, askıya alma vb. hakları saklıdır.\n\nKullanıcı da dilediği zaman hesabını kapatarak hizmeti kullanmayı sonlandırabilir.\n\n \n\n16. İletişim\n\nHer türlü soru, öneri veya şikayet için bizimle aşağıdaki adreslerden iletişime geçebilirsiniz.\n\nUnvan  : Discounturkey İnternet Hizmetleri İletişim ve Pazarlama A.Ş\n\nVergi No: 3011284995\n\nAdres    : Altınkum Mah. 423. Sk. Kaya Plaza No:35 İç Kapı No:4 Konyaaltı/ANTALYA\n\nE-posta : info@diKey.app\n\n \n\n ",
    "terms.backToHome": "Ana sayfaya dön",
  },
  en: {
    // Navbar
    "nav.howItWorks": "How it works",
    "nav.hours": "Deal hours",
    "nav.business": "For businesses",
    "nav.faq": "FAQ",
    "nav.businessRegister": "Register your business",
    "nav.businessLogin": "Business login",
    "nav.download": "Get the app",
    "nav.menu": "Toggle menu",
    "nav.privacy": "Privacy Policy",
    "nav.terms": "Terms of Use",

    // Store badges
    "store.appStore": "Download on the App Store",
    "store.googlePlay": "Get it on Google Play",

    // Hero
    "hero.eyebrow": "Antalya's instant discount app",
    "hero.title1": "Scan at checkout.",
    "hero.title2": "Save instantly.",
    "hero.subtitle": "Time-limited deals at cafés, restaurants and more, from Konyaaltı to Lara. Pick a deal, get your QR code scanned at checkout and the discount comes off right away.",
    "hero.forBusiness": "For businesses",
    "hero.stat1.qualifier": "up to",
    "hero.stat1.label": "off at set hours",
    "hero.stat2.label": "partner venues in Antalya",
    "hero.stat3.value": "Free",
    "hero.stat3.label": "on iOS and Android",

    // Phone mockup
    "phone.label": "Interactive preview of the diKey app",
    "phone.location": "Konyaaltı, Antalya",
    "phone.all": "All",
    "phone.useQr": "Use with QR",
    "phone.showAtCheckout": "Scan at checkout",
    "phone.qrHint": "Show it to the cashier before paying; the discount is applied to your bill.",
    "phone.scanning": "Scanning at checkout…",
    "phone.scanned": "Scanned, your discount is ready!",
    "phone.applied": "Discount applied",
    "phone.back": "Back",
    "phone.bubble": "Wherever you are, there's a deal!",
    "phone.sea": "MEDITERRANEAN",

    // Categories
    "category.cafe": "Café & breakfast",
    "category.restaurant": "Restaurants",
    "category.dessert": "Desserts & ice cream",
    "category.spa": "Spa & beauty",
    "category.fitness": "Fitness",
    "category.pet": "Pets",
    "category.flowers": "Flowers",
    "category.stationery": "Stationery",
    "category.hotel": "Hotels",
    "category.butcher": "Butcher",
    "category.pub": "Pub",

    // Partner strip
    "partners.title": "Some of the diKey venues in Antalya",

    // How it works
    "how.eyebrow": "How it works",
    "how.title": "A discount in three steps.",
    "how.subtitle": "No coupon codes to remember. Your phone and a QR code are all it takes.",
    "how.s1.title": "Find a deal",
    "how.s1.desc": "Open the app and see discounts near you on the map, based on your location and the time of day.",
    "how.s2.title": "Scan the QR at checkout",
    "how.s2.desc": "Before paying, tell the staff you're using a diKey discount and get your QR code scanned.",
    "how.s3.title": "Save on the spot",
    "how.s3.desc": "The discount is applied to your payment straight away. You pay the venue as usual.",

    // Marquee
    "marquee.1": "An opportunity every hour",
    "marquee.2": "Wherever you are, there's a deal",
    "marquee.3": "Catch the deal hours",
    "marquee.4": "Scan at checkout, save instantly",

    // Deal hours timeline
    "hours.eyebrow": "Deal hours",
    "hours.title": "Slide the clock, see what's on.",
    "hours.subtitle": "Venues turn their quiet hours into discounts, so you can be in the right place at the right time.",
    "hours.live": "Live · Antalya time",
    "hours.night": "It's night in Antalya · try midday",
    "hours.selected": "Your chosen time",
    "hours.now": "Now",
    "hours.slider": "Choose a time",
    "hours.openAt": "Open at this time",
    "hours.openCount": "{count} deals",
    "hours.openCountOne": "1 deal",
    "hours.openNone": "No open deals",
    "hours.openNoneHint": "Keep sliding, new deals open throughout the day.",
    "hours.ends": "Ends {time}",
    "hours.footnote": "Hours and rates are examples; check the app for current deals.",

    // Categories bento
    "pocket.eyebrow": "Categories",
    "pocket.title1": "di",
    "pocket.titleK": "K",
    "pocket.title2": "ey fits every pocket.",
    "pocket.subtitle": "From breakfast to the gym, from florists to stationers: time-limited discounts for every need.",
    "pocket.imageAlt": "A venue page in the diKey app with its QR code and deal hours",
    "pocket.imageCaption": "Every venue's deal hours and your QR code, on one screen.",
    "pocket.more.title": "And more.",
    "pocket.more.desc": "Florists, hotels, stationers, butchers: the diKey network keeps growing across Antalya.",

    // Campaigns
    "ads.eyebrow": "Campaigns",
    "ads.title": "Wherever you are, there's a deal.",
    "ads.subtitle": "From gyms to spas, pet shops to restaurants: diKey campaigns from all over the city.",
    "ads.prev": "Previous campaign",
    "ads.next": "Next campaign",
    "ads.alt": "diKey campaign visual",

    // For businesses
    "biz.eyebrow": "For businesses",
    "biz.title": "Turn quiet hours into full tables.",
    "biz.subtitle": "Set your deal hours and let diKey users find you on the map. Scan the customer's QR code and the discount applies instantly.",
    "biz.p1.title": "No commission, no extra fees",
    "biz.p1.desc": "No cut of your revenue and no surprise charges.",
    "biz.p2.title": "You control the hours",
    "biz.p2.desc": "Switch discounts on only when you want and turn empty hours into revenue.",
    "biz.p3.title": "One scan at checkout",
    "biz.p3.desc": "Scan the customer's QR code and the discount applies instantly.",
    "biz.p4.title": "Reach thousands of users",
    "biz.p4.desc": "diKey users nearby see your venue on the map.",
    "biz.register": "Register your business",
    "biz.login": "Business login",
    "biz.panel.title": "Create a deal hour",
    "biz.panel.live": "Live preview",
    "biz.panel.rate": "Discount",
    "biz.panel.window": "Time window",
    "biz.panel.preview": "What users see",
    "biz.panel.venue": "Your venue",

    // Trust
    "trust.title": "Use it with confidence",
    "trust.p1.title": "KVKK-compliant data processing",
    "trust.p1.desc": "Your personal data is processed under Turkey's data protection law (KVKK, No. 6698).",
    "trust.p2.title": "No payments through diKey",
    "trust.p2.desc": "You pay the venue directly, just as you normally would.",
    "trust.p3.title": "Delete your account anytime",
    "trust.p3.desc": "In the app via Settings > Account > Delete Account, or by emailing us.",

    // FAQ
    "faq.eyebrow": "FAQ",
    "faq.title": "Frequently asked",
    "faq.subtitle": "Can't find what you're looking for? Write to us:",
    "faq.q1": "What is diKey?",
    "faq.a1": "diKey is a deals platform that brings together the time-limited discounts offered by partner venues in Antalya. Venues make the most of their quiet hours, and you discover deals nearby and get the discount at checkout with your QR code.",
    "faq.q2": "How do I use a discount at checkout?",
    "faq.a2": "Pick the deal in the app and tell the venue you're using a diKey discount before you pay. Once your QR code is scanned at checkout, the discount is applied to your payment during the deal's valid hours.",
    "faq.q3": "Does diKey cost anything?",
    "faq.a3": "You can download diKey for free from the App Store and Google Play. No payments are taken through diKey; you pay the venue directly as usual.",
    "faq.q4": "Where can I learn about privacy and KVKK?",
    "faq.a4": "Your personal data is processed under Turkey's Personal Data Protection Law (KVKK, No. 6698). You'll find which data is processed, why, and your rights in our {privacyLink}. For the app's terms, see the {termsLink}.",
    "faq.privacyLinkText": "Privacy Policy",
    "faq.termsLinkText": "Terms of Use",
    "faq.q5": "How can I delete my account?",
    "faq.a5": "Use Settings > Account > Delete Account in the app. You can also request deletion by emailing info@dikey.app. The process is completed within 48 hours.",

    // CTA
    "cta.title": "Make your next coffee a discounted one.",
    "cta.subtitle": "Download diKey for free and never miss the deal hours near you.",

    // Footer
    "footer.tagline": "Antalya's instant discount app. Right place, right time, pay less.",
    "footer.explore": "Explore",
    "footer.business": "Businesses",
    "footer.legal": "Legal",
    "footer.contact": "Contact",
    "footer.location": "Konyaaltı / Antalya",
    "footer.copyright": "© {year} DiscounTurkey İnternet Hizmetleri İletişim ve Pazarlama A.Ş. All rights reserved.",

    // 404
    "notFound.title": "Looks like this deal has expired.",
    "notFound.desc": "The page you're looking for may have moved or never existed. Current deals are on the home page.",
    "notFound.cta": "Back to home",

    // Privacy Policy
    "privacy.title": "Privacy Policy",
    "privacy.lastUpdated": "Last updated: 2025",
    "privacy.content": "PRIVACY POLICY AND INFORMATION NOTICE\nEffective Date: 06.08.2025\nData Controller:\nDiscounturkey İnternet Hizmetleri İletişim ve Pazarlama Anonim Şirketi\n \n1. WHAT IS diKey?\nThe diKey application is a digital discount platform developed for local and global businesses, including but not limited to cafés, restaurants, beaches, retail stores, and other service-sector businesses. It enables businesses to share their campaigns and discount offers with users.\n \n2. PURPOSE OF THE PRIVACY POLICY AND INFORMATION NOTICE\nThis Privacy Policy and Information Notice has been prepared by Discounturkey İnternet Hizmetleri İletişim ve Pazarlama A.Ş. (“diKey”) to inform visitors and users about the processing of personal data in accordance with Law No. 6698 on the Protection of Personal Data (KVKK), related regulations, and binding decisions of the Personal Data Protection Authority.\nPersonal data will be processed, stored, and deleted upon the request of the data subject in compliance with applicable legislation. This document also explains the legal rights of data subjects and the procedures for the collection and processing of personal data. This Policy applies to all natural and legal persons registered in the diKey application.\n \n3. RESPONSIBILITIES OF diKey\nPursuant to Article 3 of Law No. 6698, personal data refers to any information relating to an identified or identifiable natural person. diKey processes personal data as a Data Controller in accordance with the Law and may record, process, store, update, and, where legally permitted, transfer such data to third parties.\nCollected personal data may be processed in compliance with the principles set out in Articles 4, 5, and 6 of the Law—lawfully and fairly, accurately, for specific, explicit, and legitimate purposes, in a manner that is limited and proportionate, and retained for the period required by applicable legislation or necessary for the purpose of processing—for the following purposes:\n• Fulfillment of obligations arising from Law No. 6698 and related regulations;\n• Proper execution of diKey’s activities in accordance with legislation and internal policies;\n• Conducting product and service offers, notifications, advertising, promotion, sales, and marketing activities;\n• Managing user requests and operational processes;\n• Establishment and performance of contracts with users;\n• Establishment, exercise, or protection of diKey’s legal rights;\n• Determination and implementation of diKey’s commercial and business strategies.\nIf you register for diKey, use the platform, or visit diKey’s website or applications, your personal data may be collected and processed automatically or non-automatically through channels such as email, telephone, websites, contracts, and physical or electronic forms, in accordance with Articles 5 and 6 of the Law.\n \n4. TRANSFER OF PERSONAL DATA\nPersonal data collected by diKey may be transferred to business partners, affiliates, and legally authorized public institutions and organizations in accordance with Articles 8 and 9 of Law No. 6698.\n \n5. RIGHTS OF DATA SUBJECTS\nData subjects may apply to diKey in writing at any time and have the right to:\n• Learn whether their personal data is being processed and, if so, request information regarding the processing purpose and whether it is used in accordance with that purpose;\n• Learn the third parties to whom personal data is transferred domestically or abroad;\n• Request correction of incomplete or inaccurate personal data;\n• Request deletion or destruction of personal data within the framework of Article 7 of the Law;\n• Object to results arising against them due to analysis of data exclusively through automated systems;\n• Request compensation for damages in case personal data is processed unlawfully and results in loss.\nApplications may be submitted via email to info@dikey.app or by post to the company’s registered address:\nAltınkum Mah. 423. Sk. Kaya Plaza No:35 İç Kapı No:4 Konyaaltı / ANTALYA\nRequests will be finalized free of charge within a maximum of 30 days in accordance with Article 13 of the Law. If the response requires additional costs, fees determined by the Personal Data Protection Authority may be charged.\n \n6. RIGHT TO AMEND\ndiKey reserves the right to amend this Privacy Policy and Information Notice in line with changes in legislation or service conditions. The most up-to-date version shall be published via the mobile application or the official website.\n \n7. CONTACT INFORMATION\nE-mail: info@dikey.app\nAddress: Altınkum Mah. 423. Sk. Kaya Plaza No:35 İç Kapı No:4 Konyaaltı / ANTALYA\nCompany Title: Discounturkey İnternet Hizmetleri İletişim ve Pazarlama A.Ş.\nTax Number: 3011284995",
    "privacy.backToHome": "Back to home",
    
    // Terms of Use
    "terms.title": "Terms of Use",
    "terms.lastUpdated": "Last updated: 2025",
    "terms.content": "TERMS OF USE\nEffective Date: 06.08.2025\nThese Terms of Use (“Terms”) must be read carefully before using the diKey Mobile Application (“Application”). The Application has been developed and is provided by Discounturkey İnternet Hizmetleri İletişim ve Pazarlama A.Ş.(“diKey”). All rights of use and disposition related to the Application belong exclusively to diKey.\nBy accessing and/or registering in the Application, the User acknowledges that they have read, fully understood, and accepted all provisions of these Terms of Use, and agrees to comply with all other conditions specified in the Application and applicable legislation.\n \n1. Description of the Service\ndiKey is a mobile application that enables users to benefit from discounts on various products and services offered by partner brands and businesses. diKey may provide users with personalized promotions, campaigns, and digital coupons.\n \n2. User Eligibility\nTo use the Application, the User must:\n• be at least 18 years old or use the Application with the consent of a legal guardian;\n• provide accurate, current, and complete information;\n• use the Application solely for lawful purposes.\n \n3. Account Creation and Security\nIn order to use the Application, the User must accept these Terms and create a user account. The User is solely responsible for maintaining the confidentiality of their account information. All actions performed through the User’s account shall be deemed to have been carried out by the User.\nProviding accurate and up-to-date information during registration is the User’s responsibility. diKey shall not be liable for any access or usage issues arising from incorrect information provided by the User.\nThe services provided through the Application generally fall within the scope of electronic services as defined under consumer protection legislation. The User determines a password for access to the Application. Each email address is unique and may be used to create only one account. The password is known only to the User and may be changed at any time. The selection and protection of the password are entirely the User’s responsibility. diKey shall not be liable for any issues arising from password usage.\n \n4. Discounts and Campaigns\nThe diKey Application serves solely as a platform to define and present campaigns provided by partner businesses. It is not possible to place orders or make payments through the Application.\n• Discounts offered through diKey are valid for limited periods and subject to the conditions determined by partner businesses.\n• Each discount is valid only at the specified locations and within the specified time periods.\n• diKey reserves the right to modify, suspend, or terminate campaigns without prior notice.\n• Users may cancel their participation in campaigns. In case of cancellation or failure to use a campaign within its validity period, partner businesses may, at their discretion, restrict the User from benefiting from the same campaign again for a certain period.\n• Participation in a campaign does not constitute a reservation or guarantee of a product or service.\n• Partner businesses may impose additional conditions regarding the use of campaigns.\n• Campaigns may be used for a single transaction only and may not be combined with other transactions or multiple memberships.\n• Users must inform the relevant business of the campaign before making a purchase; otherwise, the User may not be able to benefit from the campaign.\n \n5. Third-Party Services\ndiKey cooperates with third-party businesses to provide discounts. diKey does not guarantee the quality, safety, or suitability of the products or services offered by such third parties. Any issues arising from purchased products or services shall be the responsibility of the relevant business.\n \n6. User Responsibilities\nUsers may perform actions within the Application solely for lawful and personal purposes. Users bear full legal and criminal responsibility for all actions carried out through the Application.\nUsers are responsible for:\n• not misusing the Application (e.g., creating fake accounts or using campaigns fraudulently);\n• not engaging in behavior that negatively affects other users’ experience;\n• not attempting actions that may compromise the security of the Application, partner businesses, or third parties;\n• not being temporarily or permanently suspended from membership by diKey;\n• not modifying the Application, violating system protocols, uploading malicious software, engaging in reverse engineering, or attempting any unlawful interference;\n• using the Application solely for personal purposes and not for commercial use;\n• providing the necessary technical infrastructure such as internet access and covering all related costs;\n• following and installing Application updates.\nIn the event that diKey suffers any damage due to a breach of these responsibilities, the User shall be liable for all resulting damages and shall compensate such damages immediately.\n \n7. Intellectual Property Rights\nAll information, texts, images, trademarks, slogans, designs, software codes, page layouts, and other intellectual and industrial property rights contained in the Application belong exclusively to diKey. Any copying, reproduction, modification, distribution, publication, transmission, sale, or commercial use of the Application content, in whole or in part, without prior written consent from diKey is strictly prohibited.\nUsers agree not to reproduce, copy, distribute, process, or otherwise use the Application’s software, hardware, or content, and not to compete directly or indirectly with diKey through such actions.\n \n8. Privacy and Personal Data\ndiKey processes Users’ personal data in accordance with KVKK and GDPR. Details regarding data collection and processing are provided in the Privacy Policy. By using the Application, the User is deemed to have accepted this policy.\n \n9. Limitation of Liability\ndiKey does not guarantee that the Application will operate uninterrupted, error-free, or securely. diKey shall not be liable for any direct or indirect damages, data losses, or technical failures arising from the use of the Application.\n \n10. Right to Amend the Terms\ndiKey reserves the right to amend these Terms at any time. Amendments shall become effective upon publication within the Application.\n \n11. Assignment\ndiKey may assign these Terms, in whole or in part, at any time without notice. The User may not assign their rights or obligations under these Terms without the prior written consent of diKey.\n \n12. Force Majeure\ndiKey shall not be liable for any delay or failure in the performance of its obligations due to force majeure events recognized by law.\n \n13. Governing Law and Jurisdiction\nThese Terms shall be governed by the laws of the Republic of Türkiye. Any disputes arising out of these Terms shall be subject to the jurisdiction of the courts and enforcement offices of Antalya.\n \n14. Termination\nThese Terms shall remain in force as long as the User accesses and/or uses the Application. diKey may terminate or suspend User access unilaterally in case of any violation of these Terms or applicable legislation. The User may terminate their account at any time by closing their account.\n \n15. Contact Information\nCompany Name: Discounturkey İnternet Hizmetleri İletişim ve Pazarlama A.Ş.\nTax Number: 3011284995\nAddress: Altınkum Mah. 423. Sk. Kaya Plaza No:35 İç Kapı No:4 Konyaaltı / ANTALYA\nE-mail: info@dikey.app",
    "terms.backToHome": "Back to home",
  },
  de: {
    // Navbar
    "nav.howItWorks": "So funktioniert's",
    "nav.hours": "Deal-Zeiten",
    "nav.business": "Für Betriebe",
    "nav.faq": "FAQ",
    "nav.businessRegister": "Betrieb registrieren",
    "nav.businessLogin": "Login für Betriebe",
    "nav.download": "App laden",
    "nav.menu": "Menü öffnen/schließen",
    "nav.privacy": "Datenschutzerklärung",
    "nav.terms": "Nutzungsbedingungen",

    // Store badges
    "store.appStore": "Im App Store laden",
    "store.googlePlay": "Jetzt bei Google Play",

    // Hero
    "hero.eyebrow": "Antalyas Sofortrabatt-App",
    "hero.title1": "An der Kasse scannen.",
    "hero.title2": "Sofort sparen.",
    "hero.subtitle": "Zeitlich begrenzte Rabatte in Cafés, Restaurants und mehr – von Konyaaltı bis Lara. Angebot wählen, QR-Code an der Kasse scannen lassen und der Rabatt wird sofort abgezogen.",
    "hero.forBusiness": "Für Betriebe",
    "hero.stat1.qualifier": "bis zu",
    "hero.stat1.label": "Rabatt zu festen Zeiten",
    "hero.stat2.label": "Partnerbetriebe in Antalya",
    "hero.stat3.value": "Kostenlos",
    "hero.stat3.label": "für iOS und Android",

    // Phone mockup
    "phone.label": "Interaktive Vorschau der diKey-App",
    "phone.location": "Konyaaltı, Antalya",
    "phone.all": "Alle",
    "phone.useQr": "Mit QR einlösen",
    "phone.showAtCheckout": "An der Kasse scannen",
    "phone.qrHint": "Vor dem Bezahlen an der Kasse zeigen; der Rabatt wird auf deine Rechnung angewendet.",
    "phone.scanning": "Wird an der Kasse gescannt …",
    "phone.scanned": "Gescannt – dein Rabatt ist bereit!",
    "phone.applied": "Rabatt angewendet",
    "phone.back": "Zurück",
    "phone.bubble": "Wo du bist, ist dein Rabatt!",
    "phone.sea": "MITTELMEER",

    // Categories
    "category.cafe": "Café & Frühstück",
    "category.restaurant": "Restaurants",
    "category.dessert": "Desserts & Eis",
    "category.spa": "Spa & Beauty",
    "category.fitness": "Fitness",
    "category.pet": "Haustiere",
    "category.flowers": "Blumen",
    "category.stationery": "Schreibwaren",
    "category.hotel": "Hotels",
    "category.butcher": "Metzgerei",
    "category.pub": "Pub",

    // Partner strip
    "partners.title": "Einige diKey-Partner in Antalya",

    // How it works
    "how.eyebrow": "So funktioniert's",
    "how.title": "Rabatt in drei Schritten.",
    "how.subtitle": "Keine Gutscheincodes merken. Dein Handy und ein QR-Code genügen.",
    "how.s1.title": "Angebot finden",
    "how.s1.desc": "App öffnen und Rabatte in deiner Nähe auf der Karte sehen – passend zu Standort und Uhrzeit.",
    "how.s2.title": "QR-Code an der Kasse scannen",
    "how.s2.desc": "Sag vor dem Bezahlen, dass du einen diKey-Rabatt nutzt, und lass deinen QR-Code scannen.",
    "how.s3.title": "Sofort sparen",
    "how.s3.desc": "Der Rabatt wird direkt auf deine Zahlung angewendet. Du bezahlst wie gewohnt beim Betrieb.",

    // Marquee
    "marquee.1": "Jede Stunde eine Chance",
    "marquee.2": "Wo du bist, ist dein Rabatt",
    "marquee.3": "Schnapp dir die Deal-Zeiten",
    "marquee.4": "An der Kasse scannen, sofort sparen",

    // Deal hours timeline
    "hours.eyebrow": "Deal-Zeiten",
    "hours.title": "Uhrzeit verschieben, offene Angebote sehen.",
    "hours.subtitle": "Betriebe machen ruhige Stunden zu Rabatten – und du bist zur richtigen Zeit am richtigen Ort.",
    "hours.live": "Live · Ortszeit Antalya",
    "hours.night": "In Antalya ist es Nacht · schau mittags",
    "hours.selected": "Gewählte Uhrzeit",
    "hours.now": "Jetzt",
    "hours.slider": "Uhrzeit wählen",
    "hours.openAt": "Zu dieser Zeit geöffnet",
    "hours.openCount": "{count} Angebote",
    "hours.openCountOne": "1 Angebot",
    "hours.openNone": "Keine offenen Angebote",
    "hours.openNoneHint": "Schieb weiter – über den Tag öffnen neue Angebote.",
    "hours.ends": "Bis {time}",
    "hours.footnote": "Zeiten und Rabatte sind Beispiele; aktuelle Angebote findest du in der App.",

    // Categories bento
    "pocket.eyebrow": "Kategorien",
    "pocket.title1": "di",
    "pocket.titleK": "K",
    "pocket.title2": "ey passt in jede Tasche.",
    "pocket.subtitle": "Vom Frühstück bis zum Fitnessstudio, vom Blumenladen bis zum Schreibwarengeschäft: zeitlich begrenzte Rabatte für jeden Bedarf.",
    "pocket.imageAlt": "Betriebsseite in der diKey-App mit QR-Code und Deal-Zeiten",
    "pocket.imageCaption": "Deal-Zeiten des Betriebs und dein QR-Code auf einem Bildschirm.",
    "pocket.more.title": "Und noch mehr.",
    "pocket.more.desc": "Blumenläden, Hotels, Schreibwaren, Metzgereien: Das diKey-Netzwerk in Antalya wächst weiter.",

    // Campaigns
    "ads.eyebrow": "Kampagnen",
    "ads.title": "Wo du bist, ist dein Rabatt.",
    "ads.subtitle": "Von Fitnessstudios bis Spas, von Tierhandlungen bis Restaurants: diKey-Kampagnen aus der ganzen Stadt.",
    "ads.prev": "Vorherige Kampagne",
    "ads.next": "Nächste Kampagne",
    "ads.alt": "diKey-Kampagnenmotiv",

    // For businesses
    "biz.eyebrow": "Für Betriebe",
    "biz.title": "Aus ruhigen Stunden volle Tische machen.",
    "biz.subtitle": "Lege deine Deal-Zeiten fest und lass dich von diKey-Nutzern auf der Karte finden. QR-Code des Kunden scannen – der Rabatt gilt sofort.",
    "biz.p1.title": "Keine Provision, keine Zusatzgebühren",
    "biz.p1.desc": "Kein Anteil an deinem Umsatz, keine versteckten Kosten.",
    "biz.p2.title": "Du bestimmst die Zeiten",
    "biz.p2.desc": "Rabatte nur dann aktivieren, wann du willst – und Leerlauf in Umsatz verwandeln.",
    "biz.p3.title": "Ein Scan an der Kasse",
    "biz.p3.desc": "QR-Code des Kunden scannen, der Rabatt gilt sofort.",
    "biz.p4.title": "Tausende Nutzer erreichen",
    "biz.p4.desc": "diKey-Nutzer in der Nähe sehen deinen Betrieb auf der Karte.",
    "biz.register": "Betrieb registrieren",
    "biz.login": "Login für Betriebe",
    "biz.panel.title": "Deal-Zeit erstellen",
    "biz.panel.live": "Live-Vorschau",
    "biz.panel.rate": "Rabatt",
    "biz.panel.window": "Zeitfenster",
    "biz.panel.preview": "So sehen es Nutzer",
    "biz.panel.venue": "Dein Betrieb",

    // Trust
    "trust.title": "Mit gutem Gefühl nutzen",
    "trust.p1.title": "Datenverarbeitung nach KVKK",
    "trust.p1.desc": "Deine personenbezogenen Daten werden nach dem türkischen Datenschutzgesetz (KVKK, Nr. 6698) verarbeitet.",
    "trust.p2.title": "Keine Zahlungen über diKey",
    "trust.p2.desc": "Du bezahlst wie gewohnt direkt beim Betrieb.",
    "trust.p3.title": "Konto jederzeit löschen",
    "trust.p3.desc": "In der App unter Einstellungen > Konto > Konto löschen oder per E-Mail an uns.",

    // FAQ
    "faq.eyebrow": "FAQ",
    "faq.title": "Häufige Fragen",
    "faq.subtitle": "Nichts gefunden? Schreib uns:",
    "faq.q1": "Was ist diKey?",
    "faq.a1": "diKey ist eine Angebotsplattform, die zeitlich begrenzte Rabatte von Partnerbetrieben in Antalya in einer App bündelt. Betriebe nutzen ihre ruhigen Stunden besser, und du entdeckst Angebote in deiner Nähe und bekommst den Rabatt an der Kasse per QR-Code.",
    "faq.q2": "Wie löse ich einen Rabatt an der Kasse ein?",
    "faq.a2": "Wähle das Angebot in der App und sag dem Betrieb vor dem Bezahlen, dass du einen diKey-Rabatt nutzt. Sobald dein QR-Code an der Kasse gescannt ist, wird der Rabatt während der gültigen Deal-Zeit auf deine Zahlung angewendet.",
    "faq.q3": "Kostet diKey etwas?",
    "faq.a3": "Du kannst diKey kostenlos im App Store und bei Google Play herunterladen. Über diKey werden keine Zahlungen abgewickelt; du bezahlst wie gewohnt direkt beim Betrieb.",
    "faq.q4": "Wo finde ich Infos zu Datenschutz und KVKK?",
    "faq.a4": "Deine personenbezogenen Daten werden nach dem türkischen Datenschutzgesetz (KVKK, Nr. 6698) verarbeitet. Welche Daten zu welchem Zweck verarbeitet werden und welche Rechte du hast, steht in der {privacyLink}. Die Nutzungsregeln der App findest du in den {termsLink}.",
    "faq.privacyLinkText": "Datenschutzerklärung",
    "faq.termsLinkText": "Nutzungsbedingungen",
    "faq.q5": "Wie kann ich mein Konto löschen?",
    "faq.a5": "Nutze in der App Einstellungen > Konto > Konto löschen. Alternativ kannst du die Löschung per E-Mail an info@dikey.app beantragen. Der Vorgang wird innerhalb von 48 Stunden abgeschlossen.",

    // CTA
    "cta.title": "Dein nächster Kaffee – mit Rabatt.",
    "cta.subtitle": "Lade diKey kostenlos herunter und verpasse keine Deal-Zeit in deiner Nähe.",

    // Footer
    "footer.tagline": "Antalyas Sofortrabatt-App. Richtige Zeit, richtiger Ort, weniger zahlen.",
    "footer.explore": "Entdecken",
    "footer.business": "Betriebe",
    "footer.legal": "Rechtliches",
    "footer.contact": "Kontakt",
    "footer.location": "Konyaaltı / Antalya",
    "footer.copyright": "© {year} DiscounTurkey İnternet Hizmetleri İletişim ve Pazarlama A.Ş. Alle Rechte vorbehalten.",

    // 404
    "notFound.title": "Dieses Angebot ist wohl abgelaufen.",
    "notFound.desc": "Die gesuchte Seite wurde verschoben oder existiert nicht. Aktuelle Angebote findest du auf der Startseite.",
    "notFound.cta": "Zur Startseite",

    // Privacy Policy
    "privacy.title": "Datenschutzerklärung",
    "privacy.lastUpdated": "Zuletzt aktualisiert: 2025",
    "privacy.content": "Inhalt folgt in Kürze...",
    "privacy.backToHome": "Zurück zur Startseite",
    
    // Terms of Use
    "terms.title": "Nutzungsbedingungen",
    "terms.lastUpdated": "Zuletzt aktualisiert: 2025",
    "terms.content": "Inhalt folgt in Kürze...",
    "terms.backToHome": "Zurück zur Startseite",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("diKey-lang");
      return (saved as Language) || "tr";
    }
    return "tr";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("diKey-lang", lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

export default LanguageContext;

