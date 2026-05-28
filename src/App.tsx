import { useState, useEffect } from "react";
import { 
  Home as HomeIcon, BookOpen, User, Flame, Sparkles, Send, 
  ChevronRight, BookMarked, Menu, Compass, Eye, Heart, Info, X, HelpCircle, Smartphone
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Components
import DailyLiturgy from "./components/DailyLiturgy";
import SantoDoDia from "./components/SantoDoDia";
import Oracoes from "./components/Oracoes";
import TercoTracker from "./components/TercoTracker";

// Data
import { SAINTS, LITURGIES } from "./data";

function obterDataFormatada(data: Date = new Date()) {
  const diasSemana = [
    "Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", 
    "Quinta-feira", "Sexta-feira", "Sábado"
  ];
  const meses = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", 
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];
  
  const diaSemana = diasSemana[data.getDay()];
  const dia = data.getDate();
  const mes = meses[data.getMonth()];
  const ano = data.getFullYear();
  
  return `${diaSemana}, ${dia} de ${mes} de ${ano}`;
}

const getLiturgicalSub = (date: Date) => {
  const dayOfWeek = date.getDay();
  if (dayOfWeek === 0) {
    return "Dia do Senhor - Solenidade da Ressurreição • Tempo Comum";
  } else if (dayOfWeek === 6) {
    return "Sábado Mariano - Devoção e Preparação ao Dia do Senhor";
  } else {
    const days = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
    return `${days[dayOfWeek]} da Semana Litúrgica • Tempo de Graça`;
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<"inicio" | "liturgia" | "oracoes" | "santos">("inicio");
  const [oracoesSubTab, setOracoesSubTab] = useState<"terco" | "biblioteca">("terco");
  const [selectedSaintId, setSelectedSaintId] = useState<string>("sao_jose");
  const [showDrawer, setShowDrawer] = useState<boolean>(false);
  const [showProfileModal, setShowProfileModal] = useState<boolean>(false);
  const [showAndroidInstallModal, setShowAndroidInstallModal] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  // Clock to auto update at midnight / 00:01
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 10000); // 10 seconds check which safely updates around midnight
    return () => clearInterval(interval);
  }, []);

  // Chat/Advice Engine State
  const [chatMessage, setChatMessage] = useState<string>("");
  const [chatHistory, setChatHistory] = useState<{ sender: "user" | "bot"; text: string }[]>([
    { sender: "bot", text: "Salve Maria! Seja bem-vindo ao Luz e Fé. Como posso auxiliar sua espiritualidade e oração hoje?" }
  ]);
  const [isTypingAdvice, setIsTypingAdvice] = useState<boolean>(false);

  const handleSendSpiritualAdvice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userText = chatMessage;
    setChatHistory((prev) => [...prev, { sender: "user", text: userText }]);
    setChatMessage("");
    setIsTypingAdvice(true);

    try {
      const res = await fetch("/api/spiritual-advice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          context: `Usuário está lendo sobre o santo de hoje e rezando no Luz e Fé.`
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Houve uma perda temporária de comunicação espiritual.");
      }

      setChatHistory((prev) => [...prev, { sender: "bot", text: data.response }]);
    } catch (err: any) {
      console.error(err);
      setChatHistory((prev) => [
        ...prev,
        { 
          sender: "bot", 
          text: `Caro devoto, estou em profundo silêncio contemplativo no momento. (Erro: ${err?.message || "Servidor offline"}). Verifique se a chave GEMINI_API_KEY está configurada corretamente nos Secrets.` 
        }
      ]);
    } finally {
      setIsTypingAdvice(false);
    }
  };

  const navigateToLiturgy = () => {
    setActiveTab("liturgia");
  };

  const navigateToSaint = (id: string) => {
    setSelectedSaintId(id);
    setActiveTab("santos");
  };

  return (
    <div className="min-h-screen bg-background text-on-background font-manrope selection:bg-secondary-container relative overflow-x-hidden">
      {/* Background Mesh Gradients */}
      <div className="absolute top-[-5%] left-[-10%] w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-purple-600/15 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[20%] right-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-blue-600/15 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute top-[30%] right-[10%] w-[200px] sm:w-[350px] h-[200px] sm:h-[350px] bg-pink-500/10 rounded-full blur-[70px] sm:blur-[100px] pointer-events-none z-0"></div>

      {/* Top Application Header */}
      <header className="fixed top-0 inset-x-0 h-16 bg-white/5 backdrop-blur-xl border-b border-white/10 flex items-center px-4 z-40">
        <div className="w-full max-w-container-max mx-auto flex items-center justify-between relative z-10">
          <button 
            onClick={() => setShowDrawer(true)}
            className="p-2 -ml-2 rounded-full hover:bg-white/10 active:scale-95 transition-all text-primary"
            aria-label="Menu principal"
          >
            <Menu className="w-5.5 h-5.5" />
          </button>
          
          <div className="flex flex-col items-center">
            <h1 className="font-ebGaramond text-2xl font-bold tracking-tight text-white leading-none select-none">
              Luz e Fé
            </h1>
            <span className="text-[9px] uppercase tracking-widest text-[#fcd34d] font-bold mt-0.5 leading-none select-none">
              Santuário Digital
            </span>
          </div>

          <button 
            onClick={() => setShowProfileModal(true)}
            className="p-2 -mr-2 rounded-full hover:bg-white/10 active:scale-95 transition-all text-[#fcd34d]"
            aria-label="Perfil do devoto"
          >
            <User className="w-5.5 h-5.5" />
          </button>
        </div>
      </header>

      {/* Main Container Wrapper */}
      <main className="pt-20 min-h-[calc(100vh-5rem)] relative z-10">
        <AnimatePresence mode="wait">
          {activeTab === "inicio" && (
            <motion.div
              key="inicio"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="max-w-(--spacing-container-max) mx-auto px-4 space-y-7 pb-24"
            >
              {/* Liturgical Season Hero Banner */}
              <section className="bg-gradient-to-br from-green-900/45 to-green-950/45 backdrop-blur-md border border-green-500/20 text-white p-6 rounded-2xl relative overflow-hidden shadow-lg shadow-green-950/10">
                <div className="absolute top-[-30px] right-[-30px] w-24 h-24 rounded-full bg-white/10 blur-xl" />
                <div className="relative z-10 text-left">
                  <div className="flex gap-2 items-center flex-wrap">
                    <span className="px-3.5 py-1 bg-white/15 backdrop-blur-sm rounded-full font-manrope text-[10px] font-bold uppercase tracking-widest inline-block text-[#feed5b]">
                      Tempo Comum
                    </span>
                    <span className="px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded-full font-bold text-[9px] border border-indigo-500/30 uppercase font-manrope tracking-wider animate-pulse select-none">
                      Atualiza às 00:01 ✓
                    </span>
                  </div>
                  <h3 className="font-ebGaramond text-2xl sm:text-3xl font-bold mt-3 mb-1">
                    {obterDataFormatada(currentTime)}
                  </h3>
                  <p className="font-manrope text-xs text-white/85">
                    {getLiturgicalSub(currentTime)}
                  </p>
                </div>
              </section>

              {/* Bento Grid: Santo do Dia Preview & Today Liturgy index */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Saint of the day teaser */}
                <article 
                  onClick={() => navigateToSaint("frutuoso")}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-primary/50 transition-all cursor-pointer flex flex-col justify-between group text-left relative overflow-hidden"
                >
                  <div>
                    <span className="font-manrope text-[10px] font-bold text-[#fcd34d] uppercase tracking-wider block mb-3">
                      SANTO DE HOJE
                    </span>
                    <div className="flex items-center gap-4">
                      {/* Round portrait with border glow */}
                      <img
                        className="w-14 h-14 rounded-full object-cover border-2 border-primary/45 group-hover:scale-103 transition-transform"
                        alt="São Frutuoso"
                        src={SAINTS.frutuoso.image}
                      />
                      <div>
                        <h4 className="font-ebGaramond text-xl font-bold text-white leading-tight">
                          São Frutuoso
                        </h4>
                        <p className="font-manrope text-xs text-[#fcd34d] italic leading-tight mt-0.5">
                          Tarragona, Século III
                        </p>
                      </div>
                    </div>
                    <p className="font-manrope text-xs text-white/70 leading-relaxed mt-4 max-lines-2 text-justify">
                      Primeiro bispo mártir de Tarragona. Julgado e queimado vivo na arena romana, orou continuamente pelos necessitados.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/5 flex justify-end">
                    <span className="font-manrope text-[10px] font-bold text-primary uppercase tracking-widest flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      Saber mais
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </article>

                {/* Today Readings outline list */}
                <article className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 text-left flex flex-col justify-between group">
                  <div>
                    <span className="font-manrope text-[10px] font-bold text-primary uppercase tracking-wider block mb-3">
                      LITURGIA DE HOJE
                    </span>
                    
                    {/* Rows */}
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                        <div className="text-left">
                          <p className="font-manrope text-xs text-white/50 font-semibold leading-none">Primeira Leitura</p>
                          <p className="font-ebGaramond text-base font-bold text-white mt-1 leading-none">Jeremias 31, 7-9</p>
                        </div>
                        <span className="text-[10px] uppercase font-bold text-white/40 tracking-wider">I Leitura</span>
                      </div>
                      
                      <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                        <div className="text-left">
                          <p className="font-manrope text-xs text-white/50 font-semibold leading-none">Salmo Responsorial</p>
                          <p className="font-ebGaramond text-base font-bold text-white mt-1 leading-none">Salmo 125 (126)</p>
                        </div>
                        <span className="text-[10px] uppercase font-bold text-white/40 tracking-wider">Salmo</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-left">
                          <p className="font-manrope text-xs text-white/50 font-semibold leading-none">Evangelho</p>
                          <p className="font-ebGaramond text-base font-bold text-red-400 mt-1 leading-none">Marcos 10, 46-52</p>
                        </div>
                        <span className="text-[10px] uppercase font-bold text-red-400/85 tracking-wider font-bold">Marcos</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-2">
                    <button
                      onClick={navigateToLiturgy}
                      className="w-full py-2 border border-white/10 hover:border-primary/50 hover:bg-white/5 rounded-xl font-manrope text-xs font-bold text-primary transition-all"
                    >
                      Ler Liturgia Completa
                    </button>
                  </div>
                </article>
              </div>

              {/* Grand Holy Rosary gold action button */}
              <button
                onClick={() => {
                  setActiveTab("oracoes");
                  setOracoesSubTab("terco");
                }}
                className="w-full bg-amber-500/10 hover:bg-amber-500/15 text-white p-5 rounded-2xl transition-all shadow-md active:scale-99 flex justify-between items-center text-left border border-amber-500/30 group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-300 shrink-0 border border-amber-500/20 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined align-middle select-none text-2xl font-bold">
                      reorder
                    </span>
                  </div>
                  <div>
                    <h3 className="font-ebGaramond text-xl font-bold leading-tight text-amber-200">Rezar o Terço</h3>
                    <p className="font-manrope text-xs text-amber-100/70 leading-tight mt-0.5">
                      Contemplação dos Mistérios Gozosos, Gloriosos e Luminosos.
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-amber-300 shrink-0 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Devotional quotes library banner */}
              <section className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center italic relative overflow-hidden text-white/80 font-manrope select-text leading-relaxed">
                <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3 text-secondary text-sm font-semibold select-none">
                  “
                </span>
                &ldquo;A fé é o consolo do aflito na escuridão. Onde há amor e misericórdia, aí habita o Criador com todas as suas bem-aventuranças constantes de alegria no lar.&rdquo;
                <span className="font-manrope not-italic font-bold text-xs uppercase tracking-wider text-primary block mt-4">
                  Santuário Luz e Fé
                </span>
              </section>

              {/* Floating Gemini Spiritual Companion Helper Box inside Home! */}
              <section className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-lg">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/10">
                  <Sparkles className="w-5 h-5 text-secondary fill-secondary/20" />
                  <h3 className="font-ebGaramond text-lg font-bold text-white">Conselho e Apoio Espiritual</h3>
                </div>
                <p className="font-manrope text-xs text-white/70 leading-relaxed text-left mb-4">
                  Tem alguma dúvida sobre a fé, precisa de ajuda para escrever uma oração ou deseja um conselho espiritual? Pergunte e receba apoio amparado no Evangelho.
                </p>

                {/* Chat window mockup */}
                <div className="bg-black/20 rounded-xl border border-white/10 p-3.5 space-y-3 max-h-[220px] overflow-y-auto mb-3">
                  {chatHistory.map((ch, idx) => (
                    <div 
                      key={idx} 
                      className={`flex flex-col ${ch.sender === "user" ? "items-end" : "items-start"}`}
                    >
                      <span className="text-[9px] uppercase font-bold text-white/40 mb-0.5">
                        {ch.sender === "user" ? "Sua Pergunta" : "Luz e Fé"}
                      </span>
                      <p 
                        className={`p-2.5 rounded-xl text-xs text-justify leading-relaxed font-manrope ${
                          ch.sender === "user" 
                            ? "bg-indigo-600/30 text-indigo-100 rounded-tr-none border border-indigo-500/20" 
                            : "bg-white/5 text-white rounded-tl-none border border-white/10"
                        }`}
                      >
                        {ch.text}
                      </p>
                    </div>
                  ))}

                  {isTypingAdvice && (
                    <div className="flex items-center gap-2 text-xs italic text-white/60">
                      <Sparkles className="w-3.5 h-3.5 text-secondary animate-pulse" />
                      <span>Escrevendo com amor e fé...</span>
                    </div>
                  )}
                </div>

                <form onSubmit={handleSendSpiritualAdvice} className="flex gap-2">
                  <input
                    type="text"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    placeholder="Escreva sua angústia ou dúvida espiritual..."
                    className="flex-1 bg-white/5 border border-white/10 px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-manrope text-white placeholder:text-white/40"
                    disabled={isTypingAdvice}
                  />
                  <button
                    type="submit"
                    className="bg-indigo-500 text-white p-2.5 rounded-xl hover:bg-indigo-400 active:scale-95 transition-all text-sm flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20"
                    disabled={isTypingAdvice}
                  >
                    <Send className="w-4.5 h-4.5" />
                  </button>
                </form>
              </section>
            </motion.div>
          )}

          {activeTab === "liturgia" && (
            <motion.div
              key="liturgia"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="w-full"
            >
              <DailyLiturgy onNavigateToTerco={() => setActiveTab("oracoes")} />
            </motion.div>
          )}

          {activeTab === "oracoes" && (
            <motion.div
              key="oracoes"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="w-full space-y-4"
            >
              {/* Segmented Control */}
              <div className="flex justify-center bg-white/5 border border-white/10 p-1 rounded-full max-w-sm mx-auto mb-2 relative z-25 mt-2">
                <button
                  type="button"
                  onClick={() => setOracoesSubTab("terco")}
                  className={`flex-1 py-1.5 px-4 rounded-full text-[11px] font-bold font-manrope transition-all tracking-wide ${
                    oracoesSubTab === "terco"
                      ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  SANTO TERÇO
                </button>
                <button
                  type="button"
                  onClick={() => setOracoesSubTab("biblioteca")}
                  className={`flex-1 py-1.5 px-4 rounded-full text-[11px] font-bold font-manrope transition-all tracking-wide ${
                    oracoesSubTab === "biblioteca"
                      ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  ORATÓRIO / ORAÇÕES
                </button>
              </div>

              {oracoesSubTab === "terco" ? (
                <TercoTracker />
              ) : (
                <Oracoes onStartTerco={() => setOracoesSubTab("terco")} />
              )}
            </motion.div>
          )}

          {activeTab === "santos" && (
            <motion.div
              key="santos"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="w-full"
            >
              <SantoDoDia 
                saintId={selectedSaintId} 
                onSelectSaint={setSelectedSaintId} 
                onNavigateToPrayers={() => setActiveTab("oracoes")} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Persistent Bottom Tab Navigation Bar */}
      <nav className="fixed bottom-0 inset-x-0 h-18 bg-white/5 backdrop-blur-xl border-t border-white/10 flex items-center px-2 z-45">
        <div className="flex justify-around items-center w-full max-w-container-max mx-auto h-full">
          <button
            onClick={() => setActiveTab("inicio")}
            className={`flex flex-col items-center justify-center w-16 h-full transition-colors ${
              activeTab === "inicio" ? "text-primary font-bold" : "text-white/40 hover:text-white/80"
            }`}
          >
            <HomeIcon className="w-5.2 h-5.2" />
            <span className="text-[10px] font-bold font-manrope tracking-tight mt-1">Início</span>
          </button>

          <button
            onClick={() => setActiveTab("liturgia")}
            className={`flex flex-col items-center justify-center w-16 h-full transition-colors ${
              activeTab === "liturgia" ? "text-primary font-bold" : "text-white/40 hover:text-white/80"
            }`}
          >
            <BookOpen className="w-5.2 h-5.2" />
            <span className="text-[10px] font-bold font-manrope tracking-tight mt-1">Liturgia</span>
          </button>

          <button
            onClick={() => {
              setActiveTab("oracoes");
              setOracoesSubTab("terco"); // Default to terco but can switch
            }}
            className={`flex flex-col items-center justify-center w-18 h-full transition-colors ${
              activeTab === "oracoes" ? "text-primary font-bold" : "text-white/40 hover:text-white/80"
            }`}
          >
            <Flame className="w-5.2 h-5.2" />
            <span className="text-[10px] font-bold font-manrope tracking-tight mt-1">Orações</span>
          </button>

          <button
            onClick={() => {
              setSelectedSaintId("bento");
              setActiveTab("santos");
            }}
            className={`flex flex-col items-center justify-center w-16 h-full transition-colors ${
              activeTab === "santos" ? "text-primary font-bold" : "text-white/40 hover:text-white/80"
            }`}
          >
            <User className="w-5.2 h-5.2" />
            <span className="text-[10px] font-bold font-manrope tracking-tight mt-1">Santos</span>
          </button>
        </div>
      </nav>

      {/* Hidden Slide Drawer for Extras and Developer notes */}
      <AnimatePresence>
        {showDrawer && (
          <div className="fixed inset-0 z-50 flex">
            {/* Scrim */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDrawer(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
            />
            
            {/* Drawer Body panel */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 280 }}
              className="relative w-72 max-w-[80vw] bg-white/5 backdrop-blur-2xl border-r border-white/10 shadow-2xl h-full p-6 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <header className="flex justify-between items-center border-b border-white/10 pb-4">
                  <div>
                    <h3 className="font-ebGaramond text-xl font-bold text-white">Luz e Fé</h3>
                    <p className="text-[10px] uppercase font-bold text-white/40 tracking-wider">devocional premium</p>
                  </div>
                  <button 
                    onClick={() => setShowDrawer(false)}
                    className="p-1.5 rounded-full hover:bg-white/10 text-white/60 active:scale-95 transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </header>

                <nav className="space-y-2">
                  <button
                    onClick={() => {
                      setActiveTab("inicio");
                      setShowDrawer(false);
                    }}
                    className="w-full p-3 bg-white/5 border border-white/5 hover:bg-white/10 rounded-xl flex items-center gap-3 transition-colors text-left"
                  >
                    <HomeIcon className="w-4.5 h-4.5 text-primary" />
                    <span className="text-sm font-semibold text-white">Página Inicial</span>
                  </button>
                  
                  <button
                    onClick={() => {
                      setActiveTab("liturgia");
                      setShowDrawer(false);
                    }}
                    className="w-full p-3 bg-white/5 border border-white/5 hover:bg-white/10 rounded-xl flex items-center gap-3 transition-colors text-left"
                  >
                    <BookOpen className="w-4.5 h-4.5 text-primary" />
                    <span className="text-sm font-semibold text-white">Liturgia Diária</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab("oracoes");
                      setShowDrawer(false);
                    }}
                    className="w-full p-3 bg-white/5 border border-white/5 hover:bg-white/10 rounded-xl flex items-center gap-3 transition-colors text-left"
                  >
                    <Flame className="w-4.5 h-4.5 text-primary" />
                    <span className="text-sm font-semibold text-white">Santo Terço</span>
                  </button>

                  <button
                    onClick={() => {
                      setSelectedSaintId("bento");
                      setActiveTab("santos");
                      setShowDrawer(false);
                    }}
                    className="w-full p-3 bg-white/5 border border-white/5 hover:bg-white/10 rounded-xl flex items-center gap-3 transition-colors text-left"
                  >
                    <User className="w-4.5 h-4.5 text-primary" />
                    <span className="text-sm font-semibold text-white">Enciclopédia de Santos</span>
                  </button>

                  <button
                    onClick={() => {
                      setShowAndroidInstallModal(true);
                      setShowDrawer(false);
                    }}
                    className="w-full p-3 bg-white/5 border border-white/5 hover:bg-amber-500/10 hover:border-amber-500/20 rounded-xl flex items-center justify-between transition-colors text-left group"
                  >
                    <div className="flex items-center gap-3">
                      <Smartphone className="w-4.5 h-4.5 text-amber-300" />
                      <span className="text-sm font-semibold text-white">Aplicativo Android</span>
                    </div>
                    <span className="px-1.5 py-0.5 bg-amber-500/20 text-amber-300 text-[8px] font-bold rounded tracking-wider uppercase select-none">PWA / APK</span>
                  </button>
                </nav>
              </div>

              <footer className="border-t border-white/10 pt-4 text-center">
                <p className="font-manrope text-[10px] text-white/50 font-bold">
                  Luz e Fé v1.0.0
                </p>
                <p className="font-manrope text-[9px] text-white/30 mt-1 leading-relaxed">
                  Trabalho pastoral digital e contemplação mariana profunda.
                </p>
              </footer>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Helpful Account / Developer config modal */}
      <AnimatePresence>
        {showProfileModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowProfileModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white/10 backdrop-blur-2xl rounded-2xl p-6 border border-white/10 shadow-2xl z-10 w-full max-w-sm text-center"
            >
              <button 
                onClick={() => setShowProfileModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 text-white/60 active:scale-95 transition-all"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              <div className="w-16 h-16 rounded-full bg-white/5 text-primary flex items-center justify-center mx-auto mb-4 border border-white/10">
                <User className="w-8 h-8" />
              </div>

              <h3 className="font-ebGaramond text-xl font-bold text-white">Conta do Devoto</h3>
              <p className="font-manrope text-xs text-white/60 mt-1">Paróquia Virtual Luz e Fé</p>

              <div className="mt-5 space-y-3 pt-3 border-t border-white/10 text-left">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-white/70 font-medium">Status de Integração:</span>
                  <span className="px-2 py-0.5 bg-green-500/20 text-green-300 rounded-full font-bold text-[9px] border border-green-500/30">
                    ATIVO
                  </span>
                </div>
                
                <div className="flex justify-between items-center text-xs">
                  <span className="text-white/70 font-medium">Chave Gemini AI:</span>
                  {process.env.GEMINI_API_KEY ? (
                    <span className="text-green-300 font-bold text-[10px]">VINCULADA OK</span>
                  ) : (
                    <span className="text-amber-300 font-bold text-[10px]">PADRÃO CARREGADA</span>
                  )}
                </div>

                <div className="mt-4 p-3 bg-white/5 border border-white/10 rounded-xl text-[11px] leading-relaxed text-white/70 text-justify">
                  <div className="flex gap-1.5 items-center font-bold text-primary mb-1">
                    <Info className="w-3.5 h-3.5 shrink-0" />
                    <span>Dica Pastoral</span>
                  </div>
                  Para gerar reflexões personalizadas da liturgia, certifique-se de configurar sua chave Gemini original no formulário de Secrets da plataforma AI Studio.
                </div>
              </div>

              <button
                onClick={() => setShowProfileModal(false)}
                className="w-full bg-indigo-500 text-white py-2.5 rounded-full mt-6 font-manrope text-xs font-bold hover:bg-indigo-400 active:scale-95 transition-all shadow-lg shadow-indigo-500/20"
              >
                Retornar ao Silêncio
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Interactive Android App Installation and Compilation Guide Modal */}
      <AnimatePresence>
        {showAndroidInstallModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAndroidInstallModal(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-[#111723] border border-white/10 rounded-2xl p-6 shadow-2xl z-10 w-full max-w-lg text-left overflow-y-auto max-h-[85vh] scrollbar-thin scrollbar-thumb-white/10"
            >
              <button 
                onClick={() => setShowAndroidInstallModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 text-white/50 active:scale-95 transition-all cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              <div className="flex items-center gap-3 mb-4 border-b border-white/15 pb-3">
                <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 text-yellow-300 flex items-center justify-center shrink-0">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-ebGaramond text-xl font-bold text-white">Luz e Fé no Android</h3>
                  <p className="font-manrope text-[10px] text-white/50 uppercase tracking-widest font-bold">Guia de Implantação e Acesso</p>
                </div>
              </div>

              <div className="space-y-5 text-xs text-white/80 leading-relaxed font-manrope">
                {/* 1. Admin Credentials highlights */}
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 space-y-2">
                  <h4 className="font-bold text-[#fcd34d] flex items-center gap-1.5 text-xs">
                    <span className="material-symbols-outlined text-sm font-bold align-middle">lock</span>
                    Credenciais de Administrador da Aplicação
                  </h4>
                  <p className="text-[11px] text-white/80">
                    Para acessar o painel de administração/moderação de orações enviadas pela comunidade, use os dados abaixos no campo correspondente (localizado na aba <strong>Orações</strong> &rarr; <strong>Biblioteca</strong> &rarr; <strong>Entrar como Admin</strong>):
                  </p>
                  <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
                    <div className="bg-black/30 p-2 rounded border border-white/5">
                      <span className="block text-[9px] text-white/40 uppercase font-bold font-sans">Usuário</span>
                      <span className="text-white font-bold select-all">admin</span>
                    </div>
                    <div className="bg-black/30 p-2 rounded border border-white/5">
                      <span className="block text-[9px] text-white/40 uppercase font-bold font-sans">Senha</span>
                      <span className="text-amber-300 font-bold select-all">luzefe313</span>
                    </div>
                  </div>
                </div>

                {/* 2. PWA Guide */}
                <section className="space-y-2">
                  <h4 className="font-bold text-white flex items-center gap-1.5 text-xs border-l-2 border-indigo-500 pl-2">
                    Método 1: Instalação Instantânea PWA (Não precisa de Google Play)
                  </h4>
                  <p className="text-white/70">
                    O Luz e Fé foi inteiramente programado como um Progressive Web App (PWA). Você pode adicioná-lo ao seu celular sem precisar baixar arquivos pesados:
                  </p>
                  <ol className="list-decimal pl-5 space-y-1 bg-white/5 p-3 rounded-xl border border-white/5 text-[11px] text-white/70">
                    <li>Pelo seu celular Android, abra este site de demonstração (ou o site publicado) no navegador <strong>Google Chrome</strong>.</li>
                    <li>Toque no botão de <strong>Opções</strong> do Chrome (três pontinhos no canto superior direito).</li>
                    <li>Selecione a opção <strong>&quot;Instalar aplicativo&quot;</strong> ou <strong>&quot;Adicionar ao ecrã inicial&quot;</strong>.</li>
                    <li>Pronto! Um ícone oficial com a insígnia <span className="text-[#fcd34d] font-bold">Luz e Fé</span> será criado no seu menu de aplicativos e rodará em modo imersivo de tela cheia.</li>
                  </ol>
                </section>

                {/* 3. Capacitor Native build */}
                <section className="space-y-2">
                  <h4 className="font-bold text-white flex items-center gap-1.5 text-xs border-l-2 border-indigo-500 pl-2">
                    Método 2: Compilar como App APK Nativo (Uso do Capacitor)
                  </h4>
                  <p className="text-white/70">
                    Se você deseja gerar um pacote nativo <span className="font-mono text-purple-300">.apk</span> ou <span className="font-mono text-purple-300">.aab</span> para publicar no Google Play Store, você pode envelopar este projeto de maneira simples utilizando o **CapacitorJS**:
                  </p>
                  
                  <div className="bg-black/40 p-3.5 rounded-xl border border-white/5 font-mono text-[10px] space-y-2.5 text-green-300 overflow-x-auto select-all">
                    <div>
                      <span className="text-white/40 block font-sans font-bold text-[8px] uppercase mb-1">// 1. Instalar dependências nativas do Capacitor</span>
                      npm install @capacitor/core @capacitor/cli
                    </div>
                    <div>
                      <span className="text-white/40 block font-sans font-bold text-[8px] uppercase mb-1">// 2. Inicializar o ecossistema Android</span>
                      npx cap init &quot;Luz e Fe&quot; &quot;com.luzefe.santuario&quot; --web-dir=dist
                    </div>
                    <div>
                      <span className="text-white/40 block font-sans font-bold text-[8px] uppercase mb-1">// 3. Adicionar plataforma Android</span>
                      npm install @capacitor/android && npx cap add android
                    </div>
                    <div>
                      <span className="text-white/40 block font-sans font-bold text-[8px] uppercase mb-1">// 4. Compilar site e empacotar</span>
                      npm run build && npx cap sync
                    </div>
                    <div>
                      <span className="text-white/40 block font-sans font-bold text-[8px] uppercase mb-1">// 5. Abrir no Android Studio para gerar o APK</span>
                      npx cap open android
                    </div>
                  </div>

                  <p className="text-[10px] text-white/50 italic">
                    Ao rodar o último comando, o Android Studio será aberto com o projeto pronto. Basta clicar em <strong>Build &gt; Build Bundle(s) / APK(s) &gt; Build APK</strong> para gerar o instalador nativo do seu celular!
                  </p>
                </section>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
                <button
                  onClick={() => setShowAndroidInstallModal(false)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-manrope text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-indigo-500/15"
                >
                  Entendi, Retornar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
