import { useState, useEffect } from "react";
import { LITURGIES, Liturgy } from "../data";
import { Share2, BookOpen, AlertCircle, Sparkles, Loader2, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface DailyLiturgyProps {
  onNavigateToTerco: () => void;
}

const getYYYYMMDD = (d: Date) => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getShortDateLabel = (date: Date, isToday: boolean) => {
  const label = isToday ? "Hoje" : "Amanhã";
  const day = date.getDate();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${label} (${day}/${month})`;
};

export default function DailyLiturgy({ onNavigateToTerco }: DailyLiturgyProps) {
  const [activeTab, setActiveTab] = useState<"hoje" | "amanha">("hoje");
  const [liturgyCache, setLiturgyCache] = useState<Record<string, Liturgy | null>>({
    hoje: null,
    amanha: null
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [reflection, setReflection] = useState<string | null>(null);
  const [isLoadingReflection, setIsLoadingReflection] = useState<boolean>(false);
  const [reflectionError, setReflectionError] = useState<string | null>(null);
  const [showReflectionModal, setShowReflectionModal] = useState<boolean>(false);
  const [copiedText, setCopiedText] = useState<boolean>(false);
  const [copiedReflection, setCopiedReflection] = useState<boolean>(false);

  const fetchLiturgy = async (tab: "hoje" | "amanha", force: boolean = false) => {
    if (liturgyCache[tab] && !force) {
      return;
    }

    setIsLoading(true);
    setError(null);

    const targetDate = new Date();
    if (tab === "amanha") {
      targetDate.setDate(targetDate.getDate() + 1);
    }
    const dateStr = getYYYYMMDD(targetDate);

    try {
      const res = await fetch("/api/liturgy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date: dateStr }),
      });

      if (!res.ok) {
        throw new Error("Erro na requisição do servidor.");
      }

      const data = await res.json();

      if (data.isFallback || !data.title) {
        // Fallback procedural liturgy using local data for when Gemini is not configured
        const isSunday = targetDate.getDay() === 0;
        const baseStatic = isSunday ? LITURGIES.tempoComum : LITURGIES.pentecostes;
        
        const formattedDateFull = targetDate.toLocaleDateString("pt-BR", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        });

        const fallbackData: Liturgy = {
          ...baseStatic,
          id: tab,
          title: isSunday ? "Celebrando o Dia do Senhor" : `Liturgia do Dia - ${tab === "hoje" ? "Hoje" : "Amanhã"}`,
          date: formattedDateFull.charAt(0).toUpperCase() + formattedDateFull.slice(1),
        };

        setLiturgyCache((prev) => ({ ...prev, [tab]: fallbackData }));
      } else {
        setLiturgyCache((prev) => ({ ...prev, [tab]: data }));
      }
    } catch (err: any) {
      console.error("Liturgy request failed, using client-side fallback:", err);
      // Construct a premium client-side backup
      const isSunday = targetDate.getDay() === 0;
      const baseStatic = isSunday ? LITURGIES.tempoComum : LITURGIES.tempoComum; // Or pentecostes
      const formattedDateFull = targetDate.toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      });

      const fallbackData: Liturgy = {
        ...baseStatic,
        id: tab,
        title: isSunday ? "Domingo do Tempo Comum" : "Liturgia Diária Católica",
        date: formattedDateFull.charAt(0).toUpperCase() + formattedDateFull.slice(1),
      };

      setLiturgyCache((prev) => ({ ...prev, [tab]: fallbackData }));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLiturgy(activeTab);
  }, [activeTab]);

  const liturgy: Liturgy | null = liturgyCache[activeTab];

  const handleShare = async () => {
    if (!liturgy) return;
    const textToShare = `*Liturgia Diária - ${liturgy.title}*
${liturgy.date}

*I LEITURA (${liturgy.firstReading.reference})*
${liturgy.firstReading.text.join("\n\n")}

*SALMO RESPONSORIAL (${liturgy.psalm.reference})*
Resposta: _${liturgy.psalm.response}_

*EVANGELHO (${liturgy.gospel.reference})*
${liturgy.gospel.text.join("\n\n")}

Compartilhado por Luz e Fé - Santuário Digital.`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: `Luz e Fé - Liturgia de ${liturgy.title}`,
          text: textToShare,
        });
      } else {
        await navigator.clipboard.writeText(textToShare);
        setCopiedText(true);
        setTimeout(() => setCopiedText(false), 2500);
      }
    } catch (err) {
      console.error(err);
      await navigator.clipboard.writeText(textToShare);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2500);
    }
  };

  const handleFetchReflection = async () => {
    if (!liturgy) return;
    setShowReflectionModal(true);
    setIsLoadingReflection(true);
    setReflectionError(null);
    setReflection(null);

    try {
      const res = await fetch("/api/reflection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: liturgy.title,
          date: liturgy.date,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Houve uma falha ao contatar o assistente de reflexões.");
      }

      setReflection(data.reflection);
    } catch (err: any) {
      console.error("Fetch reflection error:", err);
      setReflectionError(err?.message || "Erro de conexão ao servidor. Verifique se o servidor está rodando.");
    } finally {
      setIsLoadingReflection(false);
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="py-24 flex flex-col items-center justify-center gap-4 animate-fade-in">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
          <p className="font-manrope text-xs font-semibold text-white/50 tracking-widest uppercase">
            Buscando a Liturgia oficial com sabedoria...
          </p>
        </div>
      );
    }

    if (!liturgy) {
      return (
        <div className="py-16 text-center bg-white/5 border border-white/10 rounded-2xl p-6">
          <p className="font-ebGaramond text-lg text-white font-bold mb-3">
            Não foi possível encontrar a Liturgia
          </p>
          <button
            onClick={() => fetchLiturgy(activeTab, true)}
            className="px-5 py-2.5 bg-indigo-500 rounded-full text-xs font-bold font-manrope text-white hover:bg-indigo-400 active:scale-95 transition-all flex items-center gap-2 mx-auto cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Tentar carregar novamente
          </button>
        </div>
      );
    }

    return (
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="space-y-12"
      >
        {/* Readings Components */}
        <article className="prose">
          <header className="mb-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-8 h-[1px] bg-white/10"></span>
              <span className="font-manrope text-xs font-bold uppercase tracking-wider text-white/40">I LEITURA</span>
            </div>
            <h3 className="font-ebGaramond text-xl font-semibold text-primary">{liturgy.firstReading.reference}</h3>
          </header>
          <div className="font-manrope text-[16px] md:text-[17px] text-white/80 leading-relaxed text-justify space-y-4">
            {liturgy.firstReading.text.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          <div className="mt-4 font-manrope text-sm font-semibold text-secondary italic">Palavra do Senhor.</div>
        </article>

        {/* Meditative Image Visual Anchor */}
        <figure className="rounded-xl overflow-hidden aspect-[16/9] relative group shadow-sm border border-white/10">
          <img
            alt={liturgy.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
            src={liturgy.meditationImage || "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=800&q=85"}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-4 text-white text-xs italic font-manrope">
            &ldquo;Tua Palavra é lâmpada para os meus pés e luz para o meu caminho.&rdquo;
          </div>
        </figure>

        {/* Responsorial Psalm Card container */}
        <article className="bg-white/5 backdrop-blur-md p-6 rounded-xl border border-white/10">
          <header className="mb-4">
            <span className="font-manrope text-xs font-semibold uppercase tracking-widest text-white/40 block mb-1">SALMO RESPONSORIAL</span>
            <h3 className="font-ebGaramond text-xl font-semibold text-primary">{liturgy.psalm.reference}</h3>
            
            <p className="mt-4 font-ebGaramond text-lg font-medium text-[#feed5b] italic text-center px-4 py-3 border-y border-white/5">
              {liturgy.psalm.response}
            </p>
          </header>
          <div className="font-manrope text-[16px] text-white/80 space-y-4 italic border-l-2 border-secondary/50 pl-4">
            {liturgy.psalm.verses.map((v, idx) => (
              <p key={idx}>{v}</p>
            ))}
          </div>
        </article>

        {/* Reading: Second Reading (if exists) */}
        {liturgy.secondReading && (
          <article className="prose">
            <header className="mb-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-8 h-[1px] bg-white/10"></span>
                <span className="font-manrope text-xs font-semibold uppercase tracking-wider text-white/40 font-bold">II LEITURA</span>
              </div>
              <h3 className="font-ebGaramond text-xl font-semibold text-primary">{liturgy.secondReading.reference}</h3>
            </header>
            <div className="font-manrope text-[16px] md:text-[17px] text-white/80 leading-relaxed text-justify space-y-4">
              {liturgy.secondReading.text.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="mt-4 font-manrope text-sm font-semibold text-secondary italic">Palavra do Senhor.</div>
          </article>
        )}

        {/* Gospel Header (Acclamação) */}
        <div className="flex flex-col items-center justify-center py-6 border-y border-white/10 text-center">
          <span className="font-manrope text-xs font-semibold uppercase tracking-widest text-[#feed5b] mb-1">ACLAMAÇÃO AO EVANGELHO</span>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-secondary fill-secondary" />
            <h2 className="font-ebGaramond text-2xl font-semibold text-white">{liturgy.acclamation.text}</h2>
            <Sparkles className="w-4 h-4 text-secondary fill-secondary" />
          </div>
          <p className="font-manrope text-sm text-white/70 mt-2 italic max-w-sm">
            &ldquo;{liturgy.acclamation.verse}&rdquo;
          </p>
        </div>

        {/* Gospel Reading */}
        <article className="prose">
          <header className="mb-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-8 h-[1px] bg-white/10"></span>
              <span className="font-manrope text-xs font-semibold uppercase tracking-wider text-white/40 font-bold">EVANGELHO</span>
            </div>
            <h3 className="font-ebGaramond text-xl font-semibold text-primary">{liturgy.gospel.reference}</h3>
          </header>
          <div className="font-manrope text-[16px] md:text-[17px] text-white/80 leading-relaxed text-justify space-y-4">
            {liturgy.gospel.text.map((p, idx) => {
              if (idx === 0) {
                const firstLetter = p.charAt(0);
                const restOfParagraph = p.substring(1);
                return (
                  <p key={idx} className="clear-none">
                    <span className="float-left text-5xl font-ebGaramond text-primary font-bold pr-2 pt-1.5 leading-[0.8] mb-1">
                      {firstLetter}
                    </span>
                    {restOfParagraph}
                  </p>
                );
              }
              return <p key={idx}>{p}</p>;
            })}
          </div>
          <div className="mt-4 font-manrope text-sm font-semibold text-secondary italic">Palavra da Salvação.</div>
        </article>

        {/* Footer Actions buttons */}
        <div className="flex flex-col items-center gap-4 mt-12 pt-8 border-t border-white/10">
          <button
            onClick={handleShare}
            className="bg-indigo-500 text-white px-10 py-3.5 rounded-full font-manrope text-xs font-bold flex items-center gap-2 hover:bg-indigo-400 hover:shadow-lg hover:shadow-indigo-500/20 active:scale-97 transition-all tracking-wider cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            {copiedText ? "LITURGIA COPIADA!" : "COMPARTILHAR LITURGIA"}
          </button>

          <button
            onClick={handleFetchReflection}
            className="text-primary font-manrope text-xs font-bold flex items-center gap-2 hover:underline decoration-2 underline-offset-4 tracking-wider cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            VER REFLEXÃO DO DIA
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="max-w-(--spacing-container-max) mx-auto pb-24 pt-4 px-4">
      {/* Liturgical Day Selector Toggle */}
      <div className="flex justify-center gap-2 mb-6 bg-white/5 backdrop-blur-md p-1.5 rounded-full border border-white/10 max-w-sm mx-auto">
        <button
          onClick={() => {
            setActiveTab("hoje");
            setReflection(null);
          }}
          className={`flex-1 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase transition-all cursor-pointer ${
            activeTab === "hoje"
              ? "bg-primary text-on-primary shadow-sm"
              : "text-white/60 hover:text-primary"
          }`}
        >
          {getShortDateLabel(new Date(), true)}
        </button>
        <button
          onClick={() => {
            setActiveTab("amanha");
            setReflection(null);
          }}
          className={`flex-1 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase transition-all cursor-pointer ${
            activeTab === "amanha"
              ? "bg-primary text-on-primary shadow-sm"
              : "text-white/60 hover:text-[#feed5b]"
          }`}
        >
          {getShortDateLabel(new Date(Date.now() + 86400000), false)}
        </button>
      </div>

      {/* Hero Header Section */}
      {liturgy && !isLoading && (
        <section className="mb-10 text-center animate-fade-in relative z-10">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span 
              className="w-3 h-3 rounded-full transition-colors duration-500"
              style={{ 
                backgroundColor: liturgy.seasonColor || "#2D5A27",
                boxShadow: `0 0 8px ${liturgy.seasonColor || "#2D5A27"}50`
              }}
            ></span>
            <p className="font-manrope text-xs font-bold uppercase tracking-widest text-[#feed5b]">{liturgy.season}</p>
          </div>
          <h2 className="font-ebGaramond text-3xl font-medium text-white tracking-tight leading-tight mb-2">
            {liturgy.title}
          </h2>
          <p className="font-manrope text-sm text-white/60">{liturgy.date}</p>
          <div 
            className="w-12 h-[2px] mx-auto mt-4 transition-colors duration-500"
            style={{ backgroundColor: liturgy.seasonColor || "#2D5A27" }}
          ></div>
        </section>
      )}

      {/* Dynamic Content View Area */}
      {renderContent()}

      {/* Dynamic Reflection Dialog style modal powered by Server-Side Gemini */}
      <AnimatePresence>
        {showReflectionModal && liturgy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Scrim Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowReflectionModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative w-full max-w-lg bg-white/10 backdrop-blur-2xl rounded-2xl p-6 border border-white/10 shadow-2xl z-10 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
                <Sparkles className="w-5 h-5 text-secondary fill-secondary/20" />
                <h3 className="font-ebGaramond text-xl font-bold text-white">Reflexão Espiritual do Dia</h3>
              </div>

              {isLoadingReflection && (
                <div className="py-12 flex flex-col items-center justify-center gap-4">
                  <Loader2 className="w-8 h-8 text-secondary animate-spin" />
                  <p className="text-sm italic text-white/60 tracking-wider animate-pulse text-center">
                    Buscando discernimento no Espírito Santo...
                  </p>
                </div>
              )}

              {reflectionError && (
                <div className="py-6 px-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-300 flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span className="font-bold text-sm">Falha na Reflexão Espiritual</span>
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed">
                    {reflectionError}
                  </p>
                  <button
                    onClick={handleFetchReflection}
                    className="self-end text-xs font-bold py-1.5 px-3 bg-red-500 text-white rounded-lg hover:opacity-90 active:scale-95 transition-all mt-1"
                  >
                    Tentar Novamente
                  </button>
                </div>
              )}

              {reflection && (
                <div className="space-y-4 font-manrope text-[15px] text-white/80 leading-relaxed text-justify">
                  <p className="text-xs text-white/40 uppercase font-semibold border-l-2 border-secondary pl-2 py-0.5 tracking-wider">
                    {liturgy.title} • {liturgy.date}
                  </p>
                  {reflection.split("\n\n").map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                  
                  <div className="text-center pt-4 italic text-xs text-white/50">
                    &ldquo;Deixai-vos guiar pela Palavra que cura as almas.&rdquo;
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2 mt-6 border-t border-white/5 pt-4">
                {reflection && (
                  <button
                    onClick={async () => {
                      if (reflection) {
                        await navigator.clipboard.writeText(reflection);
                        setCopiedReflection(true);
                        setTimeout(() => setCopiedReflection(false), 2500);
                      }
                    }}
                    className="px-4 py-2 border border-white/10 hover:border-primary/50 hover:bg-white/5 rounded-full text-xs font-bold text-white/70 transition-all font-manrope cursor-pointer"
                  >
                    {copiedReflection ? "Copiada! ✓" : "Copiar Reflexão"}
                  </button>
                )}
                <button
                  onClick={() => setShowReflectionModal(false)}
                  className="px-5 py-2 bg-[#feed5b] text-[#554000] rounded-full text-xs font-bold hover:bg-[#ffe088] active:scale-97 transition-all font-manrope cursor-pointer"
                >
                  Fechar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
