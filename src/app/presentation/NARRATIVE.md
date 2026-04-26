# Özgür Ajanlar için Özgür Promptlar — Konuşma Metni

ÖzgürCon · ~30 dakika · Türkçe

---

## Slayt 1 — Açılış (1 dk)

Herkese merhaba, ÖzgürCon'a hoş geldiniz. Bugün sizinle "Özgür Ajanlar için Özgür Promptlar" başlıklı bir konuşma yapacağım. Önümüzdeki yarım saat boyunca şu soruyu birlikte düşüneceğiz: Açık kaynak modeller her geçen gün yaygınlaşırken, bu modelleri gerçekten yönlendiren prompt'lar neden hâlâ büyük ölçüde tescilli ellerde? Ve bu neden bir özgür yazılım meselesi? Başlayalım.

---

## Slayt 2 — Konuşmacı (1 dk)

Kısaca kendimden bahsedeyim. Ben Fatih Kadir Akın. WordPress'te, yani Automattic'te Developer Advocate olarak çalışıyorum. GitHub Star programının bir üyesiyim. Awesome ChatGPT Prompts projesini, yani bugün 160 binden fazla yıldıza ulaşmış olan listeyi 2022'de başlatan kişiyim. Bu liste zamanla büyüdü, evrildi ve bugün konuşacağımız prompts.chat platformuna dönüştü. Sosyal medyada @fkadev, GitHub'da @f olarak bulabilirsiniz.

---

## Slayt 3 — prompts.chat nedir? (1.5 dk)

prompts.chat, kısaca anlatmam gerekirse, dünyanın en büyük özgür prompt kütüphanesi. Hikâyesi 2022'de basit bir GitHub deposu olarak başladı: Awesome ChatGPT Prompts. Sadece bir markdown dosyası, sadece birkaç prompt. Ama topluluk büyüdü. Bugün 160 binden fazla GitHub yıldızı, yüzlerce katkıcı ve 17 dil desteği ile prompts.chat, sadece bir liste değil, tam teşekküllü bir platforma dönüştü. Burada en önemli şey şu: tüm bu içerik CC0, yani Kamu Malı lisansıyla yayımlanıyor. Birazdan neden CC0 dediğimize geleceğiz, ama bunu aklınızın bir köşesinde tutun: bu projedeki hiçbir şey kimsenin değil. Ya da daha doğrusu, herkesin.

---

## Slayt 4 — Açık Modeller Yaygınlaştı (1 dk)

Son birkaç yılda yapay zekâ dünyası bambaşka bir yere geldi. Bir tarafta açık kaynak büyük dil modelleri var: Deepseek, Llama, Mistral, Qwen. Diğer tarafta, ki bence asıl heyecan verici olan kısım bu, cihaz üstünde çalışabilen küçük dil modelleri var: Phi, Gemma. Yani bilgisayarınızda, telefonunuzda, hatta bir Raspberry Pi'da çalışabilen modeller. Model ağırlıkları artık özgür. Bu, sadece beş yıl önce bile hayal edilemeyecek bir noktaydı. Yapay zekâ demokratikleşti. Ama burada bir "ama" var.

---

## Slayt 5 — Ama bir katman tescilli (1 dk)

Çünkü ağırlıklar özgürleşti, evet. Peki modeli gerçekten yönlendiren şey ne? Ne yapacağına, nasıl cevap vereceğine, hangi tonu kullanacağına karar veren şey ağırlıklar değil. Prompt'lar. Ve bu katman büyük ölçüde hâlâ tescilli. ChatGPT'nin sistem prompt'unu bilmiyoruz. Cursor'ın sistem prompt'unu bilmiyoruz. Claude'un agent prompt'larını bilmiyoruz. Açık model çalıştırsanız bile, o modeli verimli kullanmanızı sağlayan bilgi tescilli kalıyor.

---

## Slayt 6 — Prompt: Yeni Kontrol Katmanı (1.5 dk)

O zaman şunu net söyleyelim: Prompt'lar yeni kontrol katmanı. Yapay zekâ ajanları dediğimiz şeyler — yani sizin adınıza karar veren, araç çağıran, kod yazan, e-posta gönderen sistemler — tamamen prompt'larla yönetiliyor. Bir ajanın ne yapacağını prompt belirler. Nasıl düşüneceğini prompt belirler. Hangi sınırlar içinde kalacağını, hangi araçları çağırabileceğini, çağırmaması gerekenleri prompt belirler. Yani bir ajanı tasarlamak, bugün, büyük ölçüde prompt yazmak demektir. Eskiden kontrol akışını kodla yazıyorduk: if-else, switch-case. Bugün kontrol akışını doğal dille yazıyoruz. Bu mimari bir değişim. Ve mimari değişimler kimin neyi kontrol ettiğini de değiştirir.

---

## Slayt 7 — Bir Ajanın Anatomisi (1.5 dk)

Bir ajanın içine bakarsanız ne görürsünüz? Önce bir sistem prompt'u — ajanın kim olduğunu, ne yaptığını, sınırlarını tanımlar. Sonra tool talimatları — hangi aracı ne zaman çağıracağı, parametreleri nasıl dolduracağı. Ardından few-shot örnekler — yani modele "şöyle düşünmeni istiyorum" diyen örnekler. Ve son olarak çıktı şeması — JSON mu, markdown mı, hangi alanlar zorunlu. Bunların hepsi prompt. Hiçbiri "kod" değil klasik anlamda. Ama hepsi, en az kod kadar kritik. Bir prompt'taki tek bir cümle, ajanın davranışını tamamen değiştirebilir. Bu yüzden prompt'lar artık birer kod artefaktı. Versiyonlanması, test edilmesi, denetlenmesi gereken şeyler.

---

## Slayt 8 — Özgür model, tescilli prompt? (1.5 dk)

Şimdi şu paradoksa gelin. Diyelim ki Llama indirip kendi sunucunuzda çalıştırıyorsunuz. Model özgür, ağırlıklar elinizde, internete bağlı değilsiniz. Süper. Ama ajanı çalıştırmak için kullandığınız prompt'lar bir SaaS'ın içinde. Ya da bir startup'ın özel deposunda. O startup batarsa? Lisansını değiştirirse? Fiyatı on katına çıkarırsa? Modeliniz özgür ama siz değilsiniz. Açık kaynağın vaadi nedir? Bağımlılığı azaltmak. Kontrolü kullanıcıya vermek. Eğer kontrol katmanı kapalıysa, bu vaat boşa çıkar. Açık model + tescilli prompt = hâlâ kilitlenmesiniz. Sadece kilidin yeri değişti.

---

## Slayt 9 — SLM'lerde Prompt = Her Şey (1.5 dk)

Burada bir an SLM'lere, küçük modellere odaklanmak istiyorum. Çünkü prompt'ların önemi en çok orada görünüyor. GPT-4 sınıfı bir model, kötü bir prompt'la bile kabul edilebilir bir cevap üretebilir. Çünkü "sağduyusu" çok geniş. Ama 3 milyar parametreli bir Phi modeli? Ya da 7 milyar parametreli bir Gemma? Onlardan iyi çıktı almak için prompt'un cerrahi bir hassasiyetle yazılmış olması gerekiyor. Yani cihaz üstü yapay zekâ — ki bu özgürlüğün gerçekten teslim edildiği yer; verileriniz cihazınızdan çıkmıyor — bu özgürlük, iyi prompt olmadan eksik kalıyor. Çünkü modeli kullanılabilir kılan şey o prompt. Cihaz üstü özgürlük, prompt özgürlüğü olmadan yarım kalır.

---

## Slayt 10 — Dört Özgürlük (1.5 dk)

O zaman özgür yazılım hareketinin temel ilkelerine geri dönelim. Richard Stallman'ın tanımladığı dört özgürlük: çalıştırma, inceleme ve değiştirme, yeniden dağıtma, ve geliştirilmiş sürümleri paylaşma özgürlüğü. Bu dört özgürlük, bence, prompt'lar için de aynen geçerli. Bir prompt'u çalıştırabilmelisiniz — istediğiniz modelle. İnceleyebilmelisiniz — kara kutu olmamalı. Değiştirebilmelisiniz — kendi ihtiyacınıza göre. Ve geliştirdiğinizi paylaşabilmelisiniz. Çünkü prompt'lar, kabul edelim, yazılımdır. Doğal dille yazılmış yazılım, ama yazılım. Bir bilgisayara ne yapması gerektiğini söyleyen talimatlar dizisi. Yazılıma uyguladığımız ilkeleri prompt'lara da uygulamak zorundayız.

---

## Slayt 11 — Neden CC0 (1.5 dk)

Peki neden CC0 seçtik? Neden MIT değil, neden Apache değil, neden Creative Commons Attribution değil? Çünkü bu lisansların hepsi sürtünme yaratıyor. Bir ajan zincirinde, prompt'u bir ajandan diğerine geçirirken atıf zorunluluğu pratikte takip edilemez bir şey. Lisans uyumluluğu kontrolü ajanın çalışma süresinde mümkün değil. CC0 ne diyor? "Bu içerik kamu malıdır. Hiçbir kısıtlama yoktur. İstediğinizi yapın." Atıf bile zorunlu değil. Çünkü inanıyoruz ki, prompt bilgisi suyun ve havanın olması gerektiği gibi olmalı: ortak. Eğer "siz prompt yazma sanatını öğrenmek için 99 dolar abonelik almalısınız" diyen bir gelecek istemiyorsak, bunu bugün engellememiz gerekiyor. CC0 bu engelin hukuki temeli.

---

## Slayt 12 — Veri özgür. Peki altyapı? (1 dk)

Tamam, prompt verisini özgürleştirdik. Bir CSV dosyasına koyduk, GitHub'a yükledik. Bitti mi? Hayır. Çünkü gerçek hayatta prompt'larla çalışmak demek; onları yönetmek, sürümlemek, ekiple paylaşmak, bir API üzerinden çağırmak, başka prompt'larla zincirlemek demek. Bütün bunları yapan altyapı tescilli kalırsa, veri özgür olsa bile, kullanıcı yine bağımlı kalır. Bu yüzden altyapı da özgür olmak zorunda.

---

## Slayt 13 — prompts.chat: Uçtan Uca Özgür (1.5 dk)

İşte tam burada prompts.chat devreye giriyor. Uçtan uca özgür bir platform. Veri tarafında, dediğim gibi, CC0. Kod tarafında MIT lisansı, GitHub'da herkese açık. Self-host edilebiliyor — yani kendi sunucunuza tek komutla kuruyorsunuz. Ve eklenebilir mimari ile geliyor: kimlik doğrulama provider'ını, depolama provider'ını, hatta modeli kendiniz seçiyorsunuz. Yani prompts.chat sadece bir web sitesi değil; aynı zamanda bir altyapı. Bir kuruluşun tüm prompt operasyonunu yönetebileceği bir platform. Ve hepsi sizin sunucunuzda, sizin kontrolünüzde, sizin verilerinizle.

---

## Slayt 14 — Tek Komutla Kurulum (1 dk)

Ne kadar kolay olduğunu göstereyim. Repo'yu klonluyorsunuz, `docker compose up` diyorsunuz, bitti. Kuruluşunuzun kendi prompts.chat örneği çalışıyor. İçeriye kendi prompt'larınızı yüklüyorsunuz. Ekibinizdeki herkes erişebiliyor. Bunu istediğinizde toplulukla paylaşabiliyorsunuz; istemediğinizde tamamen private tutabiliyorsunuz. Bu, sağlık kuruluşlarından kamu kurumlarına, hassas iş yapan herkes için kritik bir özellik.

---

## Slayt 15 — Model Context Protocol (1.5 dk)

Bir başka önemli gelişme MCP, yani Model Context Protocol. Anthropic tarafından başlatılan, ama geçtiğimiz dönemde Linux Foundation'a devredilen, açık bir standart. MCP basitçe şunu söylüyor: "Yapay zekâ modellerine bağlam ve araç sağlamanın standart bir yolu olmalı." Yani bugün ChatGPT için yazdığınız bir entegrasyon, yarın Claude'da, öbür gün açık kaynak bir modelde, hiçbir şey değiştirmeden çalışmalı. Tıpkı USB gibi: takıyorsunuz, çalışıyor. prompts.chat'in bir MCP sunucusu var. Bu sayede prompts.chat üzerindeki herhangi bir prompt'u, herhangi bir MCP destekli modele, hiçbir özel entegrasyon yazmadan sağlayabiliyorsunuz. Açık standart + açık veri + açık altyapı. Üçü bir araya geldiğinde gerçek özgürlük çıkıyor.

---

## Slayt 16 — Akış (1 dk)

Aslında akış çok basit. Bir tarafta prompts.chat var: prompt veritabanınız. Bunun önünde bir MCP sunucusu çalışıyor. MCP sunucusu, herhangi bir açık LLM ya da SLM'e bağlanıyor. Ve sonunda sizin ajanınız bu zincirden faydalanıyor. Bu zincirde hiçbir noktada bir satıcıya kilitlenme yok. Her bileşeni değiştirebilirsiniz. Modeli yarın değiştirirseniz, prompt'larınız aynen çalışmaya devam eder. Sağlayıcıyı değiştirirseniz, yine çalışır. Bu, gerçek anlamda "vendor lock-in olmayan" bir mimari.

---

## Slayt 17 — Topluluk Yönetimi (1 dk)

prompts.chat'in en güçlü yanı kod ya da altyapı değil aslında. Topluluk. İçerik kullanıcılara ait, yöneticisine değil. Yüzlerce katkıcımız var, açık bir yönetişim modelimiz var, tüm süreçler şeffaf ilerliyor. Bir prompt'u kim ekledi, kim değiştirdi, ne için değiştirdi — hepsi izlenebilir. Bu sadece bir teknik özellik değil, bir kültürel tercih. Çünkü bilgi, paylaşıldıkça büyüyen bir şey. Ve kontrolü tek bir noktada toplamadığınızda gerçekten büyüyor.

---

## Slayt 18 — Prompt'lar İçin Pull Request (1 dk)

Bunu somutlaştıran bir özellik var: Change Request sistemi. Yani prompt'lar için pull request. Bir prompt'u beğendiniz ama biraz daha iyi olabilir diye düşünüyorsunuz. Düzenlemenizi öneri olarak gönderiyorsunuz. Topluluk tartışıyor, oy veriyor, prompt'un sahibi kabul ediyor ya da etmiyor. Bu, GitHub'da yıllardır kod için yaptığımız şeyin doğal dile uyarlanmış hâli. Git iş akışının tüm gücünü, prompt'lara getiriyoruz. Versiyonlama, tartışma, peer review — hepsi.

---

## Slayt 19 — 17 Dilde Erişim (1 dk)

Ve bu hepsi 17 dilde çalışıyor. Çünkü bence özgürlük yerelleştirme ile gelir. İngilizce bilmek bir ön koşul olmamalı. Türkçe yazdığınız bir prompt'u Türkçe paylaşabilirsiniz. Birisi başka dile çevirir, paylaşır. Açık modeller, açık prompt'lar, açık diller. Erişim engellerini her seviyede düşürmek istiyoruz. Çünkü bu teknolojinin gerçekten dünyaya yayılması ancak bu şekilde mümkün.

---

## Slayt 20 — Geliştiriciler İçin (1 dk)

Geliştiriciler için neler var? Typed Prompts — yani giriş çıkışları belli olan, API'den çağrılabilen yapısal prompt'lar. Workflows — birden fazla prompt'u zincirleyerek karmaşık görevleri çözen iş akışları. Agent Skills — kodlama asistanlarına, yani Cursor, Windsurf, Claude Code gibi araçlara, kendi tech stack'iniz için yetenekler ekleme. Ve hepsinin üstüne MCP entegrasyonu. Yani prompts.chat sadece son kullanıcı için değil, bir geliştirici platformu olarak da çalışıyor.

---

## Slayt 21 — Denetlenebilir Prompt (1 dk)

Bir konu daha: denetlenebilirlik. Tescilli prompt'lar bir kara kutudur. İçinde ne var bilmiyorsunuz. Hangi önyargıları var, hangi sınırları var, kullanıcı verilerini nasıl yorumluyor — bilmiyorsunuz. Açık prompt'lar incelenebilir, denetlenebilir, güvenliği doğrulanabilir. Bu, kamu kurumları için, eğitim kurumları için, sağlık kurumları için bir lüks değil, bir zorunluluk. Bir hastanenin ajanı bir teşhis önerirken o ajanın talimatını okuyabiliyor olmamız lazım. Bu sadece şeffaflık değil, sorumluluktur.

---

## Slayt 22 — Peki Ya Çocuklar? (1 dk)

Şimdi konuşmanın belki de en önemli kısmına geliyorum. Yapay zekâ ile büyüyen bir nesil var. Benim çocuğum yapay zekâya soru sormayı, Google'a yazmadan önce öğrendi. Bu nesle biz ne bırakacağız? Onlara, "yapay zekâyı şu üç şirketin ürünleri üzerinden kullanmayı öğreneceksin, başka bir yol yok" mu diyeceğiz? Yoksa onlara özgür araçlar, açık standartlar ve gerçek prompt okuryazarlığı mı vereceğiz? Bence cevap çok net.

---

## Slayt 23 — prompts.chat / kids (1.5 dk)

Bu yüzden prompts.chat / kids'i başlattık. Robot Promi'yle birlikte çocuklar Prompt Land'de bir maceraya çıkıyorlar. Oyunlarla, görevlerle, mini bulmacalarla yapay zekâya nasıl konuşulacağını öğreniyorlar. Ama daha önemlisi: nasıl iyi sorular sorulacağını öğreniyorlar. Çünkü iyi prompt yazmak, aslında iyi düşünmektir. Net düşünmek, sınırları belirlemek, beklentileri yazıya dökmek. Bu da, yarının temel okuryazarlığı. Okuma, yazma, aritmetik ve prompt. Bu okuryazarlığı çocuklara öğretirken bunu bir şirketin ürünü üzerinden değil, özgür bir platform üzerinden yapmak kritik. prompts.chat/kids tam olarak bunu yapıyor.

---

## Slayt 24 — Prompt'lar Özgür Olmalı (1 dk)

Bütün bu konuşmayı tek bir cümleye sıkıştırmam gerekirse şunu söylerdim: Ajan çağında, kontrol katmanı kimin elindeyse, kontrol onun elindedir. Modelinizin özgür olması yeterli değil. Verinizin sizde olması yeterli değil. Eğer modelinize ne yapacağını söyleyen prompt'lar tescilli ise, gerçekten özgür değilsiniz. Bu yüzden prompt'lar özgür olmak zorunda. Hem veri olarak, hem altyapı olarak, hem de yönetim olarak.

---

## Slayt 25 — Teşekkürler (30 sn)

Beni dinlediğiniz için teşekkür ederim. Eğer projeyi beğendiyseniz, GitHub'da yıldız bırakabilir, fork'layabilir, kendi sunucunuzda çalıştırabilirsiniz. Hepsinden önemlisi, bir prompt katkısı yapabilirsiniz. Çünkü bu proje topluluğun, yani sizin. Sorularınız için buradayım. Tekrar teşekkürler.

---

**Toplam:** ~30 dakika · ~4500 kelime · 150 kelime/dk konuşma hızında
