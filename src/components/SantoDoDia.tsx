import { useState } from "react";
import { SAINTS, Saint } from "../data";
import { Sparkles, Calendar, BookOpen, ChevronRight, User, Heart, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SantoDoDiaProps {
  saintId: string;
  onSelectSaint: (id: string) => void;
  onNavigateToPrayers: () => void;
}

export default function SantoDoDia({ saintId, onSelectSaint, onNavigateToPrayers }: SantoDoDiaProps) {
  const [showGuidedPrayer, setShowGuidedPrayer] = useState<boolean>(false);
  const [prayerStep, setPrayerStep] = useState<number>(0);

  const saint: Saint = SAINTS[saintId] || SAINTS.sao_jose;

  const handleStartGuidedPrayer = () => {
    setShowGuidedPrayer(true);
    setPrayerStep(0);
  };

  const guidedSteps = [
    {
      title: "Silêncio e Respiração",
      instruction: "Sente-se confortavelmente em silêncio. Faça três respirações profundas... Inspire paz e expire qualquer preocupação. Sinta a presença amorosa de Deus neste momento.",
    },
    {
      title: "Sintonizando com a Graça de " + saint.name,
      instruction: "Contemple no silêncio o testemunho heroico e santo deixado por este exemplo de fé. Que seu coração se disponha a seguir os sacramentos e a palavra.",
    },
    {
      title: "Oração de Intercessão",
      instruction: `Recite esta oração dedicada ao santo de hoje:\n\n"Ó Senhor, concedei-nos a mesma docilidade e coragem diante dos mistérios da vida que destes a vosso servo fiel, para que iluminados pelo mesmo Espírito possamos santificar o nosso trabalho, nossa meditação e o nosso dia prático. Amém."`,
    },
    {
      title: "Confiança",
      instruction: "Agradeça a Deus por esta breve oração em comunhão com os anjos e santos que velam por nós. Siga o seu dia com paciência, alegria e amor.",
    }
  ];

  return (
    <div className="max-w-(--spacing-container-max) mx-auto px-4 pb-24 pt-4 relative z-10">
      {/* Other Saints swift tabs for navigation */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scroll-hide">
        {Object.values(SAINTS).map((st) => (
          <button
            key={st.id}
            onClick={() => {
              onSelectSaint(st.id);
              setShowGuidedPrayer(false);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition-all border ${
              saint.id === st.id
                ? "bg-indigo-600/40 text-indigo-100 border-indigo-505 border-indigo-500/40 shadow-sm"
                : "bg-white/5 border-white/10 text-white/70 hover:border-white/20 hover:text-white"
            }`}
          >
            {st.name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={saint.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {/* Saint Hero Header Section */}
          <section className="relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 shadow-lg">
            <div className="aspect-[4/5] sm:aspect-[16/10] w-full relative">
              <img
                alt={saint.name}
                className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-700"
                src={saint.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 text-white w-full">
                <span className="font-manrope text-[11px] font-bold bg-amber-500/20 text-amber-200 border border-amber-500/30 px-3.5 py-1 rounded-full mb-3 inline-block tracking-wider">
                  SANTO DO DIA
                </span>
                <h2 className="font-ebGaramond text-3xl leading-tight font-bold mb-1">
                  {saint.name}
                </h2>
                <p className="font-manrope text-xs opacity-90 italic">
                  {saint.dateStr}
                </p>
              </div>
            </div>
          </section>

          {/* Biography Detail */}
          <article className="space-y-4">
            <h3 className="font-ebGaramond text-2xl font-semibold text-primary">Biografia</h3>
            <div className="space-y-4 font-manrope text-[16px] text-white/80 leading-relaxed text-justify">
              {saint.biography.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Custom styled highlighted quote */}
            <div className="mt-6 p-4 border-l-4 border-amber-500/50 bg-white/5 border border-white/10 border-l-0 rounded-r-xl italic font-manrope text-sm text-white/85 leading-relaxed">
              &ldquo;{saint.quote.replace(/—.*$/, "")}&rdquo; 
              <span className="font-manrope text-xs block mt-2 text-primary not-italic font-semibold">
                — {saint.quote.includes("—") ? saint.quote.split("—")[1] : saint.name}
              </span>
            </div>
          </article>

          <hr className="my-10 border-white/10" />

          {/* Meditative Scripture Section */}
          <section className="bg-white/5 backdrop-blur-md p-5 rounded-2xl border border-white/10 space-y-4 shadow-xl animate-fade-in animate-fade-in">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-secondary animate-pulse" />
              <h3 className="font-ebGaramond text-xl font-semibold text-primary">
                {saint.meditationTitle}
              </h3>
            </div>
            
            <p className="font-manrope text-[11px] text-white/40 tracking-widest uppercase font-bold">
              {saint.meditationRef}
            </p>

            <div className="font-manrope text-[15px] space-y-3 leading-relaxed text-white/80">
              {saint.meditationText.map((p, idx) => (
                <p key={idx} className="italic">&ldquo;{p}&rdquo;</p>
              ))}
            </div>

            {/* Reflection card with beautiful soft-toned layer */}
            <div className="bg-indigo-500/10 p-4 rounded-xl border border-indigo-500/20 mt-6">
              <h4 className="font-manrope text-xs font-bold text-primary uppercase tracking-wider mb-2">
                REFLEXÃO ESPIRITUAL
              </h4>
              <p className="font-manrope text-[14px] leading-relaxed text-white/70 text-justify">
                {saint.reflectionText}
              </p>
            </div>

            {/* Trigger Button or Active Guided Prayer */}
            <div className="pt-4 flex justify-center">
              {!showGuidedPrayer ? (
                <button
                  onClick={handleStartGuidedPrayer}
                  className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white px-10 py-3 rounded-full font-manrope text-xs font-bold active:scale-97 transition-all tracking-wide shadow-lg shadow-indigo-500/20"
                >
                  <BookOpen className="w-4 h-4 text-secondary-fixed" />
                  INICIAR ORAÇÃO DIRIGIDA
                </button>
              ) : (
                <div className="w-full bg-black/25 border border-white/10 rounded-xl p-4 mt-2">
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/10">
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-300 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-secondary" />
                      Oração e Recolhimento
                    </span>
                    <span className="text-[10px] font-bold text-white/40">
                      Passo {prayerStep + 1} de {guidedSteps.length}
                    </span>
                  </div>

                  <div className="py-2 animate-fade-inKey text-left">
                    <h5 className="font-ebGaramond text-base font-bold text-primary mb-2">
                      {guidedSteps[prayerStep].title}
                    </h5>
                    <p className="font-manrope text-sm leading-relaxed text-white/80 text-justify whitespace-pre-line bg-white/5 p-3 rounded-lg border border-white/5 italic">
                      {guidedSteps[prayerStep].instruction}
                    </p>
                  </div>

                  <div className="flex justify-between items-center mt-4 pt-2 border-t border-white/10">
                    <button
                      onClick={() => setShowGuidedPrayer(false)}
                      className="text-xs text-white/40 hover:text-white font-semibold"
                    >
                      Sair
                    </button>
                    
                    <div className="flex gap-2">
                      {prayerStep > 0 && (
                        <button
                          onClick={() => setPrayerStep(prev => prev - 1)}
                          className="px-3 py-1 bg-white/10 hover:bg-white/15 border border-white/10 rounded-full text-xs font-bold text-white"
                        >
                          Voltar
                        </button>
                      )}
                      {prayerStep < guidedSteps.length - 1 ? (
                        <button
                          onClick={() => setPrayerStep(prev => prev + 1)}
                          className="px-4 py-1.5 bg-indigo-500 hover:bg-indigo-400 text-white rounded-full text-xs font-bold hover:shadow"
                        >
                          Avançar
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            setShowGuidedPrayer(false);
                            onNavigateToPrayers();
                          }}
                          className="px-4 py-1.5 bg-green-600 hover:bg-green-500 text-white rounded-full text-xs font-bold hover:shadow"
                        >
                          Concluir
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
