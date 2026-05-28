import { useState, useEffect } from "react";
import { MYSTERIES, RosaryMystery } from "../data";
import { 
  Play, Pause, RotateCcw, ChevronRight, ChevronLeft, 
  CheckCircle2, Sparkles, Volume2, ArrowLeft, RotateCw, Lightbulb, Check,
  Youtube, Video, ExternalLink, HelpCircle, Link as LinkIcon
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Default curated Catholic YouTube video embeds for each mystery
const DEFAULT_YOUTUBE_VIDEOS: Record<string, { title: string; embedId: string; channel: string }> = {
  luminosos: {
    title: "Terço dos Mistérios Luminosos - Pe. Reginaldo Manzotti",
    embedId: "S26IUn5gS68",
    channel: "Padre Reginaldo Manzotti"
  },
  gozosos: {
    title: "Terço dos Mistérios Gozosos - Pe. Reginaldo Manzotti",
    embedId: "U33S2kLgqDk",
    channel: "Padre Reginaldo Manzotti"
  },
  dolorosos: {
    title: "Terço dos Mistérios Dolorosos - Pe. Reginaldo Manzotti",
    embedId: "V6Wv_M2IeGo",
    channel: "Padre Reginaldo Manzotti"
  },
  gloriosos: {
    title: "Terço dos Mistérios Gloriosos - Pe. Reginaldo Manzotti",
    embedId: "_rUatLnd2Dk",
    channel: "Padre Reginaldo Manzotti"
  }
};

function getYouTubeEmbedId(url: string): string {
  if (!url) return "";
  const trimmed = url.trim();
  if (trimmed.length === 11 && !trimmed.includes("/") && !trimmed.includes(".")) {
    return trimmed;
  }
  try {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = trimmed.match(regExp);
    return (match && match[2].length === 11) ? match[2] : "";
  } catch (e) {
    return "";
  }
}

export default function TercoTracker() {
  const [activeMystery, setActiveMystery] = useState<RosaryMystery | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [expandedMysteryId, setExpandedMysteryId] = useState<string | null>("luminosos");

  // YouTube Audio/Video link states
  const [audioSource, setAudioSource] = useState<"app" | "youtube">("youtube");
  const [customYoutubeUrl, setCustomYoutubeUrl] = useState<string>(() => {
    return localStorage.getItem("luz_e_fe_custom_terco_youtube") || "";
  });
  const [inputUrl, setInputUrl] = useState<string>("");
  const [showCustomUrlForm, setShowCustomUrlForm] = useState<boolean>(false);

  // Track active step state
  const [paiNossoDone, setPaiNossoDone] = useState<boolean>(false);
  const [activeBeads, setActiveBeads] = useState<Record<number, boolean>>({});
  const [gloriaDone, setGloriaDone] = useState<boolean>(false);
  const [rosaryCompleted, setRosaryCompleted] = useState<boolean>(false);

  // Audio player state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(195); // 03:15 in seconds
  const totalDuration = 582; // 09:42 in seconds

  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= totalDuration) {
            setIsPlaying(false);
            return totalDuration;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${String(mins).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
  };

  const handleStartRosary = (mystery: RosaryMystery) => {
    setActiveMystery(mystery);
    setCurrentStepIndex(0);
    resetStepState();
  };

  const resetStepState = () => {
    setPaiNossoDone(false);
    setActiveBeads({});
    setGloriaDone(false);
  };

  const toggleBead = (beadNum: number) => {
    setActiveBeads((prev) => {
      const copy = { ...prev };
      copy[beadNum] = !copy[beadNum];
      return copy;
    });
  };

  const allBeadsCount = Object.values(activeBeads).filter(Boolean).length;

  const handleNextStep = () => {
    if (!activeMystery) return;
    if (currentStepIndex < activeMystery.steps.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
      resetStepState();
    } else {
      // Completed Rosary!
      setRosaryCompleted(true);
      setActiveMystery(null);
    }
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
      resetStepState();
    } else {
      setActiveMystery(null);
    }
  };

  const handleCloseRosary = () => {
    setActiveMystery(null);
  };

  return (
    <div className="max-w-(--spacing-container-max) mx-auto pb-24 relative z-10">
      <AnimatePresence mode="wait">
        {!activeMystery ? (
          /* Selection Screen: Accordions of mysteries */
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6 pt-4 px-4"
          >
            {/* Rosary cover image banner */}
            <section className="relative rounded-2xl overflow-hidden aspect-[16/9] md:aspect-[21/9] flex items-end shadow-lg border border-white/10">
              <img
                alt="Santo Terço beads on stone"
                className="absolute inset-0 w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuASw96BgqGJXDWwTjz2pELe7PcOXbMF2dPYXRVrnYc3jT1P1wJI3YrbSnEE0R5w1jYjuNQ5Fzphw1i1F9bmlcF783qa1onMVTyHwK5_0iaH01ZbmBEZilgA3qlplJQxlsKLfM0XTPOSPNq_QsABGeoiUWb-Pu6vd4k8V8N_pQXKsmhrXJ4kAzc06FKcypW-efQLCpEgoyKgxr2dDDgv2Szqv1g6tNcFEwFaXsfVlL1CiekqwqeabOapUOfX-Kqouoyq-pDVv1bNR4OP"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 to-transparent" />
              <div className="relative p-5 w-full">
                <h2 className="font-ebGaramond text-3xl font-bold text-white">Santo Terço</h2>
                <p className="font-manrope text-xs text-amber-300 uppercase tracking-widest font-bold">
                  A Oração da Paz e da Família
                </p>
              </div>
            </section>

            {/* Slogan Quote */}
            <p className="font-manrope text-[15px] sm:text-[16px] text-white/70 leading-relaxed text-center italic opacity-90 px-4">
              &ldquo;O Rosário é a minha oração predileta. Oração maravilhosa! Maravilhosa na sua simplicidade e na sua profundidade.&rdquo;
              <span className="font-manrope text-xs text-primary font-bold block mt-2">
                — São João Paulo II
              </span>
            </p>

            {/* Mysteries Accordions */}
            <div className="space-y-3">
              {MYSTERIES.map((mst) => {
                const isExpanded = expandedMysteryId === mst.id;
                return (
                  <div
                    key={mst.id}
                    className="border border-white/10 rounded-2xl overflow-hidden bg-white/5 backdrop-blur-md transition-colors duration-200"
                  >
                    <button
                      onClick={() => setExpandedMysteryId(isExpanded ? null : mst.id)}
                      className="w-full flex items-center justify-between p-4 cursor-pointer text-left focus:outline-none"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${mst.iconBg} ${mst.iconText}`}>
                          <span className="material-symbols-outlined align-middle select-none">
                            {mst.icon}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-ebGaramond text-lg font-bold text-white">
                            {mst.title}
                          </h3>
                          <p className="font-manrope text-[11px] text-white/50">
                            {mst.days}
                          </p>
                        </div>
                      </div>
                      <ChevronRight 
                        className={`w-5 h-5 text-primary transition-transform duration-300 ${
                          isExpanded ? "rotate-90" : ""
                        }`} 
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden border-t border-white/10"
                        >
                          <div className="p-4 pt-1 bg-black/25 space-y-4">
                            <p className="font-manrope text-xs text-white/60 leading-relaxed italic">
                              {mst.intro}
                            </p>
                            
                            <div className="grid grid-cols-1 gap-2.5">
                              {mst.steps.map((step, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center gap-4 p-2.5 border border-white/5 rounded-xl bg-white/5"
                                >
                                  <span className="font-ebGaramond text-2xl text-primary/30 font-semibold w-6 text-center">
                                    {step.number}
                                  </span>
                                  <h4 className="font-manrope text-sm font-semibold text-white/85 text-left">
                                    {step.title}
                                  </h4>
                                </div>
                              ))}
                            </div>

                            <div className="pt-2 flex justify-center">
                              <button
                                onClick={() => handleStartRosary(mst)}
                                className="px-6 py-2 bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold rounded-full transition-all active:scale-[0.98] shadow-lg shadow-indigo-500/20"
                              >
                                Contemplar este Terço
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Quick manual selection starter */}
            <div className="pt-4 flex justify-center">
              <button
                onClick={() => handleStartRosary(MYSTERIES[0])}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-amber-500/10 hover:bg-amber-500/15 border border-amber-500/30 text-amber-200 px-10 py-3.5 rounded-full font-manrope text-xs font-bold leading-none transition-all active:scale-[0.97] shadow-lg shadow-amber-500/10"
              >
                <RotateCcw className="w-4 h-4 text-amber-300" />
                INICIAR ORAÇÃO DIRETA
              </button>
            </div>
          </motion.div>
        ) : (
          /* Active Guided Rosary Bead-by-Bead Tracker Screen */
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-0"
          >
            {/* Top Bar deep navigation style */}
            <header className="sticky top-0 bg-white/5 backdrop-blur-xl border-b border-white/10 z-30 h-16 flex items-center px-4 w-full">
              <div className="flex items-center justify-between w-full max-w-container-max mx-auto">
                <button
                  onClick={handleCloseRosary}
                  className="text-primary hover:opacity-80 transition-opacity"
                  aria-label="Voltar"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h1 className="font-ebGaramond text-base font-bold text-white">
                  {currentStepIndex + 1}º {activeMystery.title.replace("Mistérios", "Mistério")}
                </h1>
                <div className="w-5 h-5" /> {/* spacer */}
              </div>
            </header>

            {/* Active Step Core Body Container */}
            <div className="p-4 space-y-6">
              {/* Art Canvas Hero */}
              <section className="relative h-[280px] w-full overflow-hidden rounded-2xl border border-white/10 shadow-sm">
                <img
                  className="w-full h-full object-cover animate-fade-in"
                  alt={activeMystery.steps[currentStepIndex].title}
                  src={activeMystery.steps[currentStepIndex].image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              </section>

              {/* Title, Fruit & Scripture */}
              <section className="text-center space-y-4">
                <h2 className="font-ebGaramond text-2xl font-bold text-primary">
                  {activeMystery.steps[currentStepIndex].title}
                </h2>
                <div className="w-12 h-[1px] bg-secondary mx-auto"></div>
                
                <blockquote className="italic font-ebGaramond text-[16px] text-white/70 leading-relaxed px-4 border-l-2 border-white/10 text-justify">
                  {activeMystery.steps[currentStepIndex].scripture}
                </blockquote>
              </section>

              {/* Fruit tag widget */}
              <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                  <Sparkles className="w-5 h-5 fill-current text-secondary" />
                </div>
                <div className="text-left">
                  <p className="font-manrope text-[10px] font-bold text-secondary uppercase tracking-widest leading-none mb-1">
                    Fruto do Mistério
                  </p>
                  <p className="font-ebGaramond text-base font-bold text-primary leading-none">
                    {activeMystery.steps[currentStepIndex].fruit}
                  </p>
                </div>
              </div>

              {/* Audio & Video Guide Switcher Container */}
              <section className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 space-y-4">
                <div className="flex bg-black/30 border border-white/5 p-1 rounded-xl">
                  <button 
                    onClick={() => setAudioSource("youtube")} 
                    className={`flex-grow py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      audioSource === "youtube" 
                        ? "bg-amber-500 text-black shadow-md shadow-amber-500/10" 
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    <Youtube className="w-3.5 h-3.5" />
                    Vídeo / Áudio (YouTube)
                  </button>
                  <button 
                    onClick={() => setAudioSource("app")} 
                    className={`flex-grow py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      audioSource === "app" 
                        ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/10" 
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Meditação por Áudio (Local)
                  </button>
                </div>

                {audioSource === "app" ? (
                  /* Local Simulated Audio Meditator */
                  <div className="space-y-3 animate-fade-in">
                    <h4 className="font-manrope text-[10px] uppercase tracking-widest text-[#fcd34d] font-bold text-center">
                      Meditação Clássica Guiada (Local)
                    </h4>
                    
                    <div className="flex items-center gap-4">
                      {/* Play circle */}
                      <button
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="w-12 h-12 rounded-full bg-indigo-500 text-white flex items-center justify-center hover:bg-indigo-400 active:scale-95 transition-all shadow-lg shadow-indigo-500/20 shrink-0"
                      >
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5.5 h-5.5 fill-current ml-0.5" />}
                      </button>

                      <div className="flex-1 space-y-1 text-left">
                        <p className="font-ebGaramond text-base font-bold text-primary leading-none">
                          Reflexão e Oração do Mistério
                        </p>
                        <p className="font-manrope text-[11px] text-white/55 leading-none">
                          Padre Marcelo Rossi
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setCurrentTime((prev) => Math.max(0, prev - 15))}
                          className="p-1.5 rounded-full hover:bg-white/5 text-white/60"
                          title="Voltar 15s"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setCurrentTime((prev) => Math.min(totalDuration, prev + 15))}
                          className="p-1.5 rounded-full hover:bg-white/5 text-white/60"
                          title="Avançar 15s"
                        >
                          <RotateCw className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Duration Line */}
                    <div className="space-y-1">
                      <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden relative">
                        <div 
                          className="absolute left-0 top-0 h-full bg-primary transition-all duration-300 rounded-full"
                          style={{ width: `${(currentTime / totalDuration) * 100}%` }}
                        />
                      </div>
                      <div className="flex justify-between font-manrope text-[10px] text-white/55">
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(totalDuration)}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* YouTube Embed video player */
                  <div className="space-y-3 text-left animate-fade-in font-manrope">
                    {(() => {
                      const defaultVideo = DEFAULT_YOUTUBE_VIDEOS[activeMystery.id] || DEFAULT_YOUTUBE_VIDEOS.luminosos;
                      const customVal = customYoutubeUrl ? getYouTubeEmbedId(customYoutubeUrl) : "";
                      const videoIdToUse = customVal || defaultVideo.embedId;
                      const currentGuideName = customVal ? "Seu Vídeo do YouTube Personalizado" : defaultVideo.title;

                      return (
                        <>
                          <div className="rounded-xl overflow-hidden aspect-video border border-white/10 shadow-lg bg-black relative">
                            <iframe
                              width="100%"
                              height="100%"
                              src={`https://www.youtube.com/embed/${videoIdToUse}?enablejsapi=1`}
                              title={currentGuideName}
                              frameBorder="0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              allowFullScreen
                              referrerPolicy="no-referrer-when-downgrade"
                              className="w-full h-full"
                            ></iframe>
                          </div>

                          <div className="pt-2 text-left space-y-2">
                            <p className="text-[11px] text-white/50 leading-relaxed pb-1.5 border-b border-white/5">
                              💡 <strong>Assista e reze:</strong> Você pode acompanhar o Terço pelo vídeo oficial do canal católico no YouTube enquanto clica e acompanha as contas do Terço logo abaixo!
                            </p>

                            {(() => {
                              const isRosaryAdmin = typeof localStorage !== "undefined" && localStorage.getItem("luz_e_fe_isAdmin") === "true";

                              if (!isRosaryAdmin) {
                                return (
                                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1.5 pt-1 text-xs">
                                    <span className="text-[11px] text-[#feed5b]/90 font-semibold max-w-full truncate">
                                      Guia: {currentGuideName}
                                    </span>
                                  </div>
                                );
                              }

                              return (
                                <>
                                  {showCustomUrlForm ? (
                                    <div className="space-y-2 pt-1.5">
                                      <span className="block text-[10px] font-bold text-[#feed5b] uppercase tracking-wider">Mudar Vídeo do YouTube (Admin)</span>
                                      <div className="flex gap-2">
                                        <input
                                          type="text"
                                          value={inputUrl}
                                          onChange={(e) => setInputUrl(e.target.value)}
                                          placeholder="Cole o link do YouTube (ex: https://www.youtube.com/watch?v=...)"
                                          className="flex-1 px-3 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 font-manrope placeholder-white/30"
                                        />
                                        <button
                                          type="button"
                                          onClick={() => {
                                            const extracted = getYouTubeEmbedId(inputUrl);
                                            if (extracted) {
                                              setCustomYoutubeUrl(inputUrl);
                                              localStorage.setItem("luz_e_fe_custom_terco_youtube", inputUrl);
                                              setShowCustomUrlForm(false);
                                            } else {
                                              alert("Link inválido! Copie o link completo do YouTube ou simplesmente o código de 11 letras do vídeo.");
                                            }
                                          }}
                                          className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl text-xs font-manrope transition-all active:scale-95 cursor-pointer shrink-0"
                                        >
                                          Salvar
                                        </button>
                                      </div>
                                      <div className="flex justify-between items-center text-[10px]">
                                        <span className="text-white/40">Suporta links normais, encurtados (youtu.be) ou IDs diretos</span>
                                        <button
                                          type="button"
                                          onClick={() => setShowCustomUrlForm(false)}
                                          className="text-amber-300 hover:underline cursor-pointer"
                                        >
                                          Cancelar
                                        </button>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1.5 pt-1 text-xs">
                                      <span className="text-[11px] text-[#feed5b]/90 font-semibold max-w-[70%] truncate">
                                        Vídeo: {currentGuideName}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setInputUrl(customYoutubeUrl);
                                          setShowCustomUrlForm(true);
                                        }}
                                        className="text-[11px] text-indigo-300 hover:text-indigo-200 hover:underline flex items-center gap-1 font-semibold cursor-pointer"
                                      >
                                        <LinkIcon className="w-3.5 h-3.5" />
                                        {customYoutubeUrl ? "Mudar Link" : "Personalizar Vídeo"}
                                      </button>
                                    </div>
                                  )}

                                  {customYoutubeUrl && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setCustomYoutubeUrl("");
                                        localStorage.removeItem("luz_e_fe_custom_terco_youtube");
                                        setInputUrl("");
                                      }}
                                      className="text-[10px] text-red-400 hover:text-red-300 hover:underline block cursor-pointer pt-1"
                                    >
                                      ✖ Remover link personalizado e usar o oficial do App
                                    </button>
                                  )}
                                </>
                              );
                            })()}
                          </div>
                        </>
                      );
                    })()}
                  </div>
                )}
              </section>

              {/* Meditation Text Details */}
              <section className="text-justify font-manrope text-[15px] leading-relaxed text-white/80 space-y-4">
                <h4 className="font-manrope text-[10px] uppercase font-bold tracking-widest text-white/40 text-center">
                  Meditação
                </h4>
                <p>{activeMystery.steps[currentStepIndex].meditation}</p>
              </section>

              {/* Prayer Guide (Bead Tracker) */}
              <section className="bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10">
                <h3 className="font-manrope text-xs font-bold text-primary tracking-wider uppercase mb-3 flex items-center gap-1.5">
                  <span className="material-symbols-outlined align-middle text-sm text-amber-300">
                    radio_button_checked
                  </span>
                  Guia Prático de Oração
                </h3>

                <div className="space-y-3 text-left">
                  {/* Pai Nosso Check */}
                  <div 
                    onClick={() => setPaiNossoDone(!paiNossoDone)}
                    className="flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-2.5 h-2.5 rounded-full ${paiNossoDone ? "bg-amber-400" : "bg-white/20"}`} />
                      <span className={`font-manrope text-sm ${paiNossoDone ? "line-through text-white/30" : "text-white/85 font-medium"}`}>
                        1º Pai Nosso
                      </span>
                    </div>
                    <CheckCircle2 className={`w-5 h-5 transition-colors ${paiNossoDone ? "text-amber-400" : "text-white/20"}`} />
                  </div>

                  {/* 10 Ave Marias beads row */}
                  <div className="py-4 px-3 border border-white/5 bg-black/20 rounded-xl space-y-3">
                    <p className="font-manrope text-xs text-white/60 font-semibold pl-2">
                      10 Ave Marias ({allBeadsCount}/10 rezadas)
                    </p>
                    <div className="flex flex-wrap gap-2.5 justify-center">
                      {Array.from({ length: 10 }).map((_, bIdx) => {
                        const num = bIdx + 1;
                        const isDone = activeBeads[num];
                        return (
                          <button
                            key={num}
                            onClick={() => toggleBead(num)}
                            className={`w-9 h-9 rounded-full border-2 text-xs font-bold flex items-center justify-center transition-all ${
                              isDone
                                ? "bg-amber-500 border-amber-400 text-black shadow-lg shadow-amber-500/20"
                                : "border-amber-500/20 text-amber-200 hover:border-amber-500/60 bg-white/5"
                            }`}
                          >
                            {isDone ? <Check className="w-4.5 h-4.5 stroke-[2.5]" /> : num}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Gloria / O meu Jesus */}
                  <div 
                    onClick={() => setGloriaDone(!gloriaDone)}
                    className="flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-2.5 h-2.5 rounded-full ${gloriaDone ? "bg-indigo-400" : "bg-white/20"}`} />
                      <span className={`font-manrope text-sm ${gloriaDone ? "line-through text-white/30" : "text-white/85 font-medium"}`}>
                        Glória ao Pai &amp; Jaculatória
                      </span>
                    </div>
                    <CheckCircle2 className={`w-5 h-5 transition-colors ${gloriaDone ? "text-indigo-400" : "text-white/20"}`} />
                  </div>
                </div>
              </section>
            </div>

            {/* Bottom floating progress CTA bar */}
            <div className="fixed bottom-0 left-0 w-full p-4 bg-black/40 backdrop-blur-xl border-t border-white/10 z-35">
              <div className="max-w-(--spacing-container-max) mx-auto flex gap-3">
                <button
                  onClick={handlePrevStep}
                  className="px-4 bg-white/10 hover:bg-white/15 border border-white/15 text-white rounded-full hover:bg-surface-container active:scale-95 transition-all text-xs font-bold"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNextStep}
                  className="flex-1 h-14 bg-indigo-505 bg-indigo-500 text-white font-manrope text-xs font-bold rounded-full flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-500/20 hover:bg-indigo-400 active:scale-97 transition-all tracking-wider uppercase"
                >
                  {currentStepIndex < activeMystery.steps.length - 1 ? (
                    <>
                      PRÓXIMO MISTÉRIO
                      <ChevronRight className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      PRÓXIMO &amp; CONCLUIR
                      <Sparkles className="w-4 h-4 text-amber-300 fill-current" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completed Rosary Modal Overlay */}
      <AnimatePresence>
        {rosaryCompleted && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setRosaryCompleted(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-[4px]"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white/10 backdrop-blur-2xl border border-white/10 p-8 rounded-2xl w-full max-w-sm text-center shadow-2xl relative z-10 space-y-4 font-manrope"
            >
              <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9 animate-bounce text-amber-300" />
              </div>
              <h3 className="font-ebGaramond text-2xl font-bold text-amber-200">Terço Concluído!</h3>
              <p className="text-xs text-white/80 leading-relaxed text-justify">
                Parabéns! Você concluiu a contemplação deste Terço com devoção santa. Que as bênçãos de Maria Santíssima e a paz do Criador acompanhem você e sua família hoje e sempre.
              </p>
              <button
                onClick={() => setRosaryCompleted(false)}
                className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-400 text-white font-manrope text-xs font-bold rounded-full shadow-lg shadow-indigo-500/20 transition-all active:scale-95"
              >
                Retornar em Paz
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
