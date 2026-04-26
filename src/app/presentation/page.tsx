import {
  SlideDeck,
  SlideTitle,
  SlideContent,
  SlideHighlight,
} from "@/components/presentation/SlideDeck";
import {
  MoveRight,
  Star,
  GitMerge,
  Sparkles,
  Globe,
  Users,
  Code,
  Zap,
  Lightbulb,
  Lock,
  Unlock,
  Cpu,
  Server,
  Heart,
  Baby,
  Languages,
  Github,
  Scale,
  Network,
  Terminal,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Özgür Ajanlar için Özgür Promptlar | prompts.chat",
  description:
    "Açık LLM/SLM çağında özgür prompt altyapısının neden kritik olduğuna dair bir konuşma.",
};

export default function PresentationPage() {
  return (
    <SlideDeck>
      {/* 1 — Açılış */}
      <div className="flex flex-col items-center justify-center text-center h-full">
        <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center mb-8 rotate-12 transition-transform hover:rotate-0 duration-500">
          <Sparkles className="w-12 h-12 text-primary" />
        </div>
        <SlideTitle className="mb-6">Özgür Ajanlar için Özgür Promptlar</SlideTitle>
        <SlideContent className="max-w-3xl mb-12">
          Açık LLM&apos;ler ve cihaz üzerindeki SLM&apos;ler çağında prompt&apos;lar neden{" "}
          <SlideHighlight>özgür</SlideHighlight> olmak zorunda?
        </SlideContent>
        <p className="text-lg text-muted-foreground mt-4">
          prompts.chat · CC0 · 160K+ ⭐
        </p>
        <p className="text-sm text-muted-foreground animate-pulse mt-12">
          İlerlemek için ok tuşları <MoveRight className="inline w-4 h-4 mx-1" />
        </p>
      </div>

      {/* 2 — Konuşmacı tanıtımı */}
      <div className="flex flex-col justify-center h-full">
        <div className="flex items-center gap-6 mb-8">
          <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-2 border-border bg-muted flex items-center justify-center shrink-0">
            <img
              src="https://github.com/f.png"
              alt="Fatih Kadir Akın"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <SlideTitle className="mb-2 md:mb-2 pb-0">Fatih Kadir Akın</SlideTitle>
            <p className="text-xl md:text-2xl text-foreground/80 mb-1">
              Developer Advocate at WordPress, Automattic
            </p>
            <p className="text-xl md:text-2xl text-muted-foreground font-mono">
              github: @f · x: @fkadev
            </p>
          </div>
        </div>
        <SlideContent>
          <ul className="space-y-3 list-disc list-inside ml-4 text-foreground/80 text-2xl md:text-3xl">
            <li>
              <SlideHighlight>GitHub Star</SlideHighlight>
            </li>
            <li>
              <SlideHighlight>Awesome ChatGPT Prompts</SlideHighlight>{" "}
              (160K+&nbsp;⭐) yaratıcısı
            </li>
            <li>
              <SlideHighlight>prompts.chat</SlideHighlight> kurucusu
            </li>
          </ul>
        </SlideContent>
      </div>

      {/* 3 — Proje nedir */}
      <div className="flex flex-col justify-center h-full">
        <Star className="w-12 h-12 text-yellow-500 mb-6" />
        <SlideTitle>prompts.chat nedir?</SlideTitle>
        <SlideContent>
          2022&apos;de <SlideHighlight>Awesome ChatGPT Prompts</SlideHighlight> olarak
          başladı. Bugün, dünyanın <SlideHighlight>en büyük özgür prompt
          kütüphanesi</SlideHighlight>: 160 binden fazla GitHub yıldızı, yüzlerce
          katkıcı, 17 dil.
        </SlideContent>
        <div className="mt-12 p-6 bg-muted/50 rounded-2xl border border-border max-w-2xl">
          <p className="text-lg text-foreground font-mono">
            Awesome ChatGPT Prompts → <SlideHighlight>prompts.chat</SlideHighlight>
          </p>
        </div>
      </div>

      {/* 3 — Açık LLM/SLM dalgası */}
      <div className="flex flex-col justify-center h-full">
        <Cpu className="w-12 h-12 text-blue-500 mb-6" />
        <SlideTitle>Açık Modeller Yaygınlaştı</SlideTitle>
        <SlideContent>
          <ul className="space-y-4 list-disc list-inside ml-4 text-foreground/80">
            <li>
              <SlideHighlight>LLM&apos;ler:</SlideHighlight> Deepseek, Llama,
              Mistral, Qwen
            </li>
            <li>
              <SlideHighlight>SLM&apos;ler (cihaz üstü):</SlideHighlight> Phi,
              Gemma
            </li>
          </ul>
          <p className="mt-8 text-2xl md:text-3xl">
            Model ağırlıkları artık <SlideHighlight>özgür</SlideHighlight>.
          </p>
        </SlideContent>
      </div>

      {/* 4 — Ama bir şey eksik */}
      <div className="flex flex-col items-center justify-center text-center h-full">
        <Lightbulb className="w-16 h-16 text-yellow-400 mb-8" />
        <SlideTitle className="text-5xl md:text-6xl">
          Ama bir katman hâlâ tescilli.
        </SlideTitle>
        <SlideContent className="max-w-4xl mt-8">
          Modelin gerçekten ne yapacağını belirleyen şey ağırlıklar değil —{" "}
          <SlideHighlight>prompt&apos;lar</SlideHighlight>.
        </SlideContent>
      </div>

      {/* 5 — Prompt = kontrol katmanı */}
      <div className="flex flex-col justify-center h-full">
        <Terminal className="w-12 h-12 text-purple-500 mb-6" />
        <SlideTitle>Prompt: Yeni Kontrol Katmanı</SlideTitle>
        <SlideContent>
          Yapay zeka ajanları prompt&apos;larla yönlendirilir. Bir ajanın{" "}
          <SlideHighlight>ne yapacağını</SlideHighlight>,{" "}
          <SlideHighlight>nasıl düşüneceğini</SlideHighlight> ve{" "}
          <SlideHighlight>hangi sınırlar içinde kalacağını</SlideHighlight>{" "}
          belirleyen şey prompt&apos;lardır.
        </SlideContent>
      </div>

      {/* 6 — Ajan anatomisi */}
      <div className="flex flex-col justify-center h-full">
        <SlideTitle>Bir Ajanın Anatomisi</SlideTitle>
        <SlideContent>
          <ul className="mt-4 space-y-6 list-disc list-inside ml-4 text-foreground/80 text-2xl md:text-3xl">
            <li>System prompt — kimliği ve sınırları</li>
            <li>Tool talimatları — neyi nasıl çağıracağı</li>
            <li>Few-shot örnekler — düşünme biçimi</li>
            <li>Çıktı şeması — formatı ve kalitesi</li>
          </ul>
          <p className="mt-8 text-xl md:text-2xl">
            Hepsi prompt. Hepsi <SlideHighlight>kod kadar kritik</SlideHighlight>.
          </p>
        </SlideContent>
      </div>

      {/* 7 — Özgür model + tescilli prompt = paradoks */}
      <div className="flex flex-col items-center justify-center text-center h-full">
        <Lock className="w-16 h-16 text-red-500 mb-8" />
        <SlideTitle className="text-5xl md:text-6xl">
          Özgür model, tescilli prompt?
        </SlideTitle>
        <SlideContent className="max-w-4xl mt-8">
          Model özgür olsa bile, kullanıcı prompt&apos;u kontrol eden{" "}
          <SlideHighlight>üçüncü bir tarafa</SlideHighlight> bağımlı kalır.
          <br />
          <br />
          Bu, açık kaynağın vaadini boşa çıkarır.
        </SlideContent>
      </div>

      {/* 8 — SLM odaklı */}
      <div className="flex flex-col justify-center h-full">
        <Zap className="w-12 h-12 text-green-500 mb-6" />
        <SlideTitle>SLM&apos;lerde Prompt = Her Şey</SlideTitle>
        <SlideContent>
          1T+ parametreli modellerin &quot;sağduyusuna&quot; sahip olmayan küçük
          modeller; iyi çıktıyı ancak{" "}
          <SlideHighlight>iyi tasarlanmış, savaşta sınanmış prompt&apos;larla</SlideHighlight>{" "}
          üretebilir.
          <br />
          <br />
          Cihaz üstünde çalışan özgürlük, prompt özgürlüğü olmadan eksiktir.
        </SlideContent>
      </div>

      {/* 9 — Özgür yazılım perspektifi */}
      <div className="flex flex-col justify-center h-full">
        <Heart className="w-12 h-12 text-rose-500 mb-6" />
        <SlideTitle>Dört Özgürlük, Prompt İçin de Geçerli</SlideTitle>
        <SlideContent>
          <ul className="space-y-4 list-disc list-inside ml-4 text-foreground/80 text-2xl md:text-3xl">
            <li>0 — Çalıştırma özgürlüğü</li>
            <li>1 — İnceleme ve değiştirme özgürlüğü</li>
            <li>2 — Yeniden dağıtma özgürlüğü</li>
            <li>3 — Geliştirilmiş sürümleri paylaşma özgürlüğü</li>
          </ul>
          <p className="mt-8 text-xl md:text-2xl">
            Prompt&apos;lar da <SlideHighlight>yazılımdır</SlideHighlight>.
          </p>
        </SlideContent>
      </div>

      {/* 10 — Neden CC0 */}
      <div className="flex flex-col justify-center h-full">
        <Scale className="w-12 h-12 text-amber-500 mb-6" />
        <SlideTitle>Neden CC0 (Kamu Malı)?</SlideTitle>
        <SlideContent>
          Prompt bilgisi <SlideHighlight>sıfır kısıtlamayla</SlideHighlight>{" "}
          paylaşılmalı.
          <br />
          <br />
          Atıf zorunluluğu bile bir ajan zincirinin önünde sürtünmedir. CC0,
          prompt&apos;ları gerçek anlamda <SlideHighlight>kamu malı</SlideHighlight>{" "}
          yapar — herkes, her yerde, her amaçla kullanabilir.
        </SlideContent>
      </div>

      {/* 11 — Veri özgür, peki ya altyapı? */}
      <div className="flex flex-col items-center justify-center text-center h-full">
        <Server className="w-16 h-16 text-primary mb-8" />
        <SlideTitle className="text-5xl md:text-6xl">
          Veri özgür. Peki altyapı?
        </SlideTitle>
        <SlideContent className="max-w-4xl mt-8">
          CSV&apos;de prompt yayımlamak yetmez.
          <br />
          <br />
          Yayma, sürümleme, çalıştırma, paylaşma katmanı da{" "}
          <SlideHighlight>özgür</SlideHighlight> olmalı.
        </SlideContent>
      </div>

      {/* 12 — prompts.chat platformu */}
      <div className="flex flex-col justify-center h-full">
        <Unlock className="w-12 h-12 text-emerald-500 mb-6" />
        <SlideTitle>prompts.chat: Uçtan Uca Özgür</SlideTitle>
        <SlideContent>
          <ul className="space-y-4 list-disc list-inside ml-4 text-foreground/80 text-2xl md:text-3xl">
            <li>
              <SlideHighlight>Veri:</SlideHighlight> CC0
            </li>
            <li>
              <SlideHighlight>Kod:</SlideHighlight> MIT, GitHub&apos;da
            </li>
            <li>
              <SlideHighlight>Self-host:</SlideHighlight> tek komutla kendi
              sunucunuzda
            </li>
            <li>
              <SlideHighlight>Pluggable:</SlideHighlight> auth, depolama,
              sağlayıcı
            </li>
          </ul>
        </SlideContent>
      </div>

      {/* 13 — Self-host komut */}
      <div className="flex flex-col justify-center h-full">
        <Terminal className="w-12 h-12 text-foreground mb-6" />
        <SlideTitle>Tek Komutla Kurulum</SlideTitle>
        <div className="mt-4 p-8 bg-muted/60 rounded-2xl border border-border max-w-3xl font-mono text-xl md:text-2xl">
          <span className="text-muted-foreground">$ </span>
          <span className="text-primary">docker compose up</span>
        </div>
        <SlideContent className="mt-10">
          Kuruluşlar, ajanlarında kullandıkları prompt&apos;ları{" "}
          <SlideHighlight>kendi altyapılarında</SlideHighlight> yönetir; istedikleri
          zaman toplulukla paylaşır.
        </SlideContent>
      </div>

      {/* 14 — MCP */}
      <div className="flex flex-col justify-center h-full">
        <Network className="w-12 h-12 text-indigo-500 mb-6" />
        <SlideTitle>Model Context Protocol</SlideTitle>
        <SlideContent>
          MCP, Linux Foundation&apos;a devredildi —{" "}
          <SlideHighlight>açık standart</SlideHighlight>, model-bağımsız bir
          entegrasyon protokolü.
          <br />
          <br />
          prompts.chat, MCP sunucusu üzerinden{" "}
          <SlideHighlight>herhangi bir açık modele</SlideHighlight> prompt sağlar.
        </SlideContent>
      </div>

      {/* 15 — Mimari diyagramı */}
      <div className="flex flex-col justify-center h-full">
        <SlideTitle>Akış</SlideTitle>
        <div className="mt-8 flex flex-wrap items-center gap-3 text-base md:text-xl font-mono text-foreground bg-muted/60 p-6 rounded-2xl border max-w-fit">
          <span className="px-3 py-2 bg-background rounded-lg border">
            prompts.chat
          </span>
          <MoveRight className="w-5 h-5 text-primary" />
          <span className="px-3 py-2 bg-background rounded-lg border">
            MCP sunucusu
          </span>
          <MoveRight className="w-5 h-5 text-primary" />
          <span className="px-3 py-2 bg-background rounded-lg border">
            Açık LLM / SLM
          </span>
          <MoveRight className="w-5 h-5 text-primary" />
          <span className="px-3 py-2 bg-background rounded-lg border text-primary">
            Ajanınız
          </span>
        </div>
        <SlideContent className="mt-10 text-2xl md:text-3xl">
          Hiçbir noktada satıcıya kilitlenme yok.
        </SlideContent>
      </div>

      {/* 16 — Topluluk yönetimi */}
      <div className="flex flex-col justify-center h-full">
        <Users className="w-12 h-12 text-pink-500 mb-6" />
        <SlideTitle>Topluluk Yönetimi</SlideTitle>
        <SlideContent>
          İçerik <SlideHighlight>topluluğun</SlideHighlight> ve{" "}
          <SlideHighlight>tüm insanlığın</SlideHighlight>.
          <br />
          <br />
          Yüzlerce katkıcı, açık yönetişim, şeffaf süreçler.
        </SlideContent>
      </div>

      {/* 17 — Change Requests */}
      <div className="flex flex-col justify-center h-full">
        <GitMerge className="w-12 h-12 text-orange-500 mb-6" />
        <SlideTitle>Prompt&apos;lar İçin Pull Request</SlideTitle>
        <SlideContent>
          <SlideHighlight>Change Request</SlideHighlight> sistemi: prompt&apos;lar
          versiyonlanır, tartışılır, geliştirilir.
          <br />
          <br />
          Git iş akışının tüm gücü, doğal dile.
        </SlideContent>
      </div>

      {/* 18 — 17 dil */}
      <div className="flex flex-col justify-center h-full">
        <Languages className="w-12 h-12 text-cyan-500 mb-6" />
        <SlideTitle>17 Dilde Erişim</SlideTitle>
        <SlideContent>
          İngilizce zorunluluğu olmadan,{" "}
          <SlideHighlight>kendi dilinizde</SlideHighlight> prompt yazın, paylaşın,
          çevirin.
          <br />
          <br />
          Özgürlük, yerelleştirme demektir.
        </SlideContent>
      </div>

      {/* 19 — Geliştiriciler için */}
      <div className="flex flex-col justify-center h-full">
        <Code className="w-12 h-12 text-violet-500 mb-6" />
        <SlideTitle>Geliştiriciler İçin</SlideTitle>
        <SlideContent>
          <ul className="space-y-3 list-disc list-inside ml-4 text-foreground/80 text-2xl md:text-3xl">
            <li>Typed Prompts — yapısal, API üzerinden çalıştırılabilir</li>
            <li>Workflows — birden çok prompt&apos;ı zincirle</li>
            <li>Agent Skills — kodlama asistanları için yetenekler</li>
            <li>MCP — model-bağımsız entegrasyon</li>
          </ul>
        </SlideContent>
      </div>

      {/* 20 — Güvenlik / denetlenebilirlik */}
      <div className="flex flex-col justify-center h-full">
        <ShieldCheck className="w-12 h-12 text-teal-500 mb-6" />
        <SlideTitle>Denetlenebilir Prompt</SlideTitle>
        <SlideContent>
          Tescilli prompt&apos;lar bir <SlideHighlight>kara kutudur</SlideHighlight>
          .
          <br />
          <br />
          Açık prompt&apos;lar incelenebilir, denetlenebilir, güvenliği
          doğrulanabilir. Kamu kurumları, eğitim, sağlık için olmazsa olmaz.
        </SlideContent>
      </div>

      {/* 21 — Yeni nesil */}
      <div className="flex flex-col justify-center h-full">
        <Baby className="w-12 h-12 text-pink-400 mb-6" />
        <SlideTitle>Peki Ya Çocuklar?</SlideTitle>
        <SlideContent>
          Yapay zekayla büyüyen bir nesil var.
          <br />
          <br />
          Onlara <SlideHighlight>tescilli bir kontrol katmanı</SlideHighlight> mı
          bırakacağız, yoksa{" "}
          <SlideHighlight>özgür araçlar ve okuryazarlık mı</SlideHighlight>?
        </SlideContent>
      </div>

      {/* 22 — Kids platformu */}
      <div className="flex flex-col justify-center h-full">
        <Sparkles className="w-12 h-12 text-yellow-400 mb-6" />
        <SlideTitle>prompts.chat / kids</SlideTitle>
        <SlideContent>
          Robot Promi&apos;yle <SlideHighlight>Prompt Land</SlideHighlight>{" "}
          macerası: çocuklar oyunlarla yapay zekayla nasıl konuşulacağını öğrenir.
          <br />
          <br />
          Çünkü prompt okuryazarlığı, geleceğin{" "}
          <SlideHighlight>temel okuryazarlığıdır</SlideHighlight>.
        </SlideContent>
        <div className="mt-10">
          <Link href="/kids">
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 rounded-xl"
            >
              prompts.chat/kids
            </Button>
          </Link>
        </div>
      </div>

      {/* 23 — Çağrı */}
      <div className="flex flex-col items-center justify-center text-center h-full">
        <SlideTitle className="text-5xl md:text-6xl">
          Prompt&apos;lar Özgür Olmalı.
        </SlideTitle>
        <SlideContent className="max-w-4xl mt-8">
          Çünkü ajan çağında, kontrol katmanı kimin elindeyse,{" "}
          <SlideHighlight>kontrol onun elindedir</SlideHighlight>.
        </SlideContent>
      </div>

      {/* 24 — Kapanış / CTA */}
      <div className="flex flex-col items-center justify-center text-center h-full">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-8">
          <Globe className="w-12 h-12 text-primary" />
        </div>
        <SlideTitle>Teşekkürler</SlideTitle>
        <SlideContent className="max-w-2xl mb-12">
          Katkıda bulun, fork&apos;la, kendi sunucunda çalıştır.
        </SlideContent>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="https://prompts.chat" target="_blank">
            <Button size="lg" className="text-lg px-8 py-6 rounded-xl">
              prompts.chat
            </Button>
          </Link>
          <Link
            href="https://github.com/f/awesome-chatgpt-prompts"
            target="_blank"
          >
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 rounded-xl"
            >
              <Github className="w-5 h-5 mr-2" />
              GitHub&apos;da Yıldızla
            </Button>
          </Link>
        </div>
        <p className="text-sm text-muted-foreground mt-12">
          CC0 · Kamu Malı · Özgür Yazılım
        </p>
      </div>
    </SlideDeck>
  );
}
