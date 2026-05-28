import { useState } from "react";
import { PRAYERS, PrayerCategory } from "../data";
import { Search, Sparkles, BookOpen, ChevronRight, Bookmark, ArrowLeft, Plus, Trash2, Shield, Check, X, ShieldAlert, MessageSquare, Youtube, ExternalLink, Link as LinkIcon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface OracoesProps {
  onStartTerco: () => void;
}

interface CommunityPrayer {
  id: string;
  title: string;
  text: string;
  author: string;
  date: string;
  status: "pending" | "approved" | "rejected";
}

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

export default function Oracoes({ onStartTerco }: OracoesProps) {
  const [searchQuery, setSearchQuery] = useState<string>(" ");
  
  // Custom YouTube linkages for individual prayers
  const [prayerYoutubeMap, setPrayerYoutubeMap] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem("luz_e_fe_prayer_youtube_map");
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });
  const [showLinkYoutubeInput, setShowLinkYoutubeInput] = useState<boolean>(false);
  const [tempYoutubeUrl, setTempYoutubeUrl] = useState<string>("");

  const [customPrayers, setCustomPrayers] = useState<{ title: string; text: string }[]>(() => {
    try {
      const saved = localStorage.getItem("luz_e_fe_custom_prayers");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Community Prayers State with pre-seeded values if empty
  const [communityPrayers, setCommunityPrayers] = useState<CommunityPrayer[]>(() => {
    try {
      const saved = localStorage.getItem("luz_e_fe_community_prayers");
      if (saved) return JSON.parse(saved);
      
      const initial: CommunityPrayer[] = [
        {
          id: "c1",
          title: "Prece de Gratidão pela Saúde",
          text: "Senhor meu Deus, Vos agradeço por restabelecer a saúde do meu pai. Em vossas mãos colocamos as vidas de todos os doentes que clamam por vossa compaixão e misericórdia.",
          author: "Gustavo Niederauer",
          date: "26/05/2026",
          status: "approved"
        },
        {
          id: "c2",
          title: "Conforto para Quem Sofre Violência",
          text: "Pai celeste, abençoai e confortai todas as pessoas que sofrem em silêncio por conta da discórdia e da agressão. Que a vossa luz traga discernimento, paz e conciliação para as famílias.",
          author: "Ana Julia",
          date: "25/05/2026",
          status: "approved"
        }
      ];
      localStorage.setItem("luz_e_fe_community_prayers", JSON.stringify(initial));
      return initial;
    } catch (e) {
      return [];
    }
  });

  const [isAdminMode, setIsAdminMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem("luz_e_fe_isAdmin") === "true";
    } catch (e) {
      return false;
    }
  });
  const [showAdminLoginModal, setShowAdminLoginModal] = useState(false);
  const [adminUser, setAdminUser] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminError, setAdminError] = useState("");

  const [newPrayerTitle, setNewPrayerTitle] = useState("");
  const [newPrayerText, setNewPrayerText] = useState("");
  const [newPrayerAuthor, setNewPrayerAuthor] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [formError, setFormError] = useState("");
  const [postSuccessMessage, setPostSuccessMessage] = useState<string | null>(null);
  
  // Set default empty search on mount
  useState(() => {
    setSearchQuery("");
  });

  const [selectedCategory, setSelectedCategory] = useState<PrayerCategory | null>(null);
  const [viewingPrayer, setViewingPrayer] = useState<{ id?: string; title: string; text: string; author?: string; status?: string; date?: string } | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  // Custom Category for personal user prayers
  const myCategory: PrayerCategory = {
    id: "minhas-oracoes",
    title: "Minhas Orações",
    description: "Preces, intenções e orações pessoais gravadas com amor neste dispositivo.",
    icon: "favorite", // Hearts icon
    bgClass: "bg-red-500/10 text-rose-300 border-rose-500/20",
    textClass: "text-rose-300",
    prayers: customPrayers
  };

  // Category for Approved Community Prayers
  const communityCategory: PrayerCategory = {
    id: "comunidade-oracoes",
    title: "Mural da Comunidade",
    description: "Orações enviadas por fiéis e aprovadas pela nossa equipe de moderação para amparar corações.",
    icon: "forum", // Forum / Groups dialogue
    bgClass: "bg-amber-500/10 text-amber-300 border-amber-500/20",
    textClass: "text-amber-300",
    prayers: communityPrayers.filter(p => p.status === "approved")
  };

  // Administrator pending queue category
  const pendingCount = communityPrayers.filter(p => p.status === "pending").length;
  const adminCategory: PrayerCategory = {
    id: "admin-mod-oracoes",
    title: "Aprovação de Orações",
    description: `Fila de Moderação: ${pendingCount} prece(s) enviada(s) por usuários aguardando sua liberação.`,
    icon: "shield",
    bgClass: "bg-amber-400/20 text-yellow-300 border-amber-400/30 border animate-pulse",
    textClass: "text-yellow-300",
    prayers: communityPrayers.filter(p => p.status === "pending")
  };

  // Compile final categories list
  const allCategories = [
    ...(isAdminMode ? [adminCategory] : []),
    myCategory,
    communityCategory,
    ...PRAYERS
  ];

  // Filter prayers matches
  const allMatchingPrayers = allCategories.flatMap(cat => 
    cat.prayers.map(p => ({ ...p, categoryTitle: cat.title, categoryObject: cat }))
  ).filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenCategory = (cat: PrayerCategory) => {
    if (cat.id === "terco") {
      onStartTerco();
    } else {
      setSelectedCategory(cat);
      setViewingPrayer(null);
    }
  };

  const startFeaturedNovena = () => {
    const novenaCategory = PRAYERS.find(c => c.id === "novenas");
    if (novenaCategory) {
      setSelectedCategory(novenaCategory);
      const featured = novenaCategory.prayers.find(p => p.title.includes("Desatadora"));
      if (featured) {
        setViewingPrayer(featured);
      }
    }
  };

  const handleSavePrayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPrayerTitle.trim() || !newPrayerText.trim()) {
      setFormError("Por favor, informe o título e o texto da sua oração.");
      return;
    }

    const updated = [{ title: newPrayerTitle.trim(), text: newPrayerText.trim() }, ...customPrayers];
    setCustomPrayers(updated);
    localStorage.setItem("luz_e_fe_custom_prayers", JSON.stringify(updated));
    setNewPrayerTitle("");
    setNewPrayerText("");
    setFormError("");
    setShowAddForm(false);
  };

  const handleDeletePrayer = (indexToDelete: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const updated = customPrayers.filter((_, idx) => idx !== indexToDelete);
    setCustomPrayers(updated);
    localStorage.setItem("luz_e_fe_custom_prayers", JSON.stringify(updated));
    if (viewingPrayer && viewingPrayer.title === customPrayers[indexToDelete]?.title) {
      setViewingPrayer(null);
    }
  };

  const handleApprovePrayer = (id?: string) => {
    if (!id) return;
    const updated = communityPrayers.map(p => 
      p.id === id ? { ...p, status: "approved" as const } : p
    );
    setCommunityPrayers(updated);
    localStorage.setItem("luz_e_fe_community_prayers", JSON.stringify(updated));
    setViewingPrayer(null);
  };

  const handleRejectPrayer = (id?: string) => {
    if (!id) return;
    const updated = communityPrayers.map(p => 
      p.id === id ? { ...p, status: "rejected" as const } : p
    );
    setCommunityPrayers(updated);
    localStorage.setItem("luz_e_fe_community_prayers", JSON.stringify(updated));
    setViewingPrayer(null);
  };

  const handleSaveCommunityPrayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPrayerTitle.trim() || !newPrayerText.trim()) {
      setFormError("Por favor, informe o título e o texto da oração.");
      return;
    }

    const newPr: CommunityPrayer = {
      id: "cp_" + Date.now(),
      title: newPrayerTitle.trim(),
      text: newPrayerText.trim(),
      author: newPrayerAuthor.trim() || "Anônimo",
      date: new Date().toLocaleDateString("pt-BR"),
      status: "pending"
    };

    const updated = [newPr, ...communityPrayers];
    setCommunityPrayers(updated);
    localStorage.setItem("luz_e_fe_community_prayers", JSON.stringify(updated));
    
    setNewPrayerTitle("");
    setNewPrayerText("");
    setNewPrayerAuthor("");
    setFormError("");
    setShowAddForm(false);
    setPostSuccessMessage("Sua prece foi enviada com sucesso! Ela foi direcionada para a fila de moderação e ficará visível para todos os fiéis no Mural da Comunidade assim que um administrador ler e aprovar a publicação.");
  };

  return (
    <div className="max-w-(--spacing-container-max) mx-auto px-4 pb-24 relative z-10">
      <AnimatePresence mode="wait">
        {!selectedCategory ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6 pt-4"
          >
            {/* Search Section */}
            <section className="mt-4">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                  <Search className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar orações, novenas..."
                  className="block w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl font-manrope text-sm text-white/80 placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all focus:bg-white/10"
                />
              </div>
            </section>

            {/* If searching */}
            {searchQuery.trim() !== "" ? (
              <section className="space-y-3 animate-fade-in">
                <h3 className="font-manrope text-xs font-bold text-white/40 uppercase tracking-widest">
                  Resultados da busca ({allMatchingPrayers.length})
                </h3>
                
                {allMatchingPrayers.length === 0 ? (
                  <p className="text-sm italic text-white/60 text-center py-6">
                    Nenhuma oração encontrada para &ldquo;{searchQuery}&rdquo;.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-2">
                    {allMatchingPrayers.map((prayer, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setSelectedCategory(prayer.categoryObject);
                          setViewingPrayer(prayer);
                        }}
                        className="p-4 bg-white/5 border border-white/10 rounded-xl text-left hover:bg-white/10 hover:border-white/20 transition-all flex justify-between items-center group"
                      >
                        <div>
                          <p className="font-manrope text-[11px] text-amber-300 font-semibold">{prayer.categoryTitle}</p>
                          <h4 className="font-ebGaramond text-base font-bold text-white group-hover:text-indigo-300 transition-colors">
                            {prayer.title}
                          </h4>
                        </div>
                        <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
                      </button>
                    ))}
                  </div>
                )}
              </section>
            ) : (
              <>
                {/* Regular App header */}
                <header className="mb-4">
                  <h2 className="font-ebGaramond text-3xl font-bold text-primary mb-1">Orações</h2>
                  <p className="font-manrope text-sm text-white/60 leading-relaxed">
                    Encontre conforto e conexão através da nossa biblioteca sagrada.
                  </p>
                </header>

                {/* Categories Bento Grid */}
                <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {allCategories.map((cat) => (
                    <div
                      key={cat.id}
                      onClick={() => handleOpenCategory(cat)}
                      className="group relative bg-white/5 border border-white/10 rounded-xl p-5 transition-all duration-300 hover:border-white/20 hover:bg-white/10 shadow-lg cursor-pointer overflow-hidden flex flex-col justify-between"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <span className={`inline-block p-2 rounded-full mb-3 ${cat.bgClass || "bg-indigo-500/10 border border-indigo-500/20 text-indigo-300"}`}>
                            <span className="material-symbols-outlined shrink-0 align-middle text-lg">
                              {cat.icon}
                            </span>
                          </span>
                          <h3 className="font-ebGaramond text-xl font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">
                            {cat.title}
                          </h3>
                          <p className="font-manrope text-xs text-white/60 leading-relaxed">
                            {cat.description}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-white/40 opacity-0 group-hover:opacity-100 transition-all" />
                      </div>

                      {/* Small tags/chips in row for common prayers or personal prayers */}
                      {(cat.id === "comuns" || cat.id === "minhas-oracoes") && cat.prayers.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                          {cat.prayers.slice(0, 3).map((p, pIdx) => (
                            <span 
                              key={pIdx} 
                              className="px-2.5 py-0.5 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full font-manrope text-[10px] text-white/80 transition-colors"
                            >
                              {p.title}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </section>

                {/* Featured Section - Novena a Maria Desatadora */}
                <section className="relative rounded-2xl overflow-hidden min-h-[180px] flex items-center shadow-lg group border border-white/10">
                  <img
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                    alt="Maria desando nós"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdTKWOhXd7Ya57fYK6ri9TQH-YyX81NM7njMllKsGsF9H42S-YVkAyo1_x1eBxpWY3TNaxCD9s-NtxESphPvv8RQzRwkroChmExTBE8WmtidbX_smcQZyHXt_Pd58J--jLyuNfxznaq9D-Epdxri5fbkPnN2WwTCNlvoWRnLl5A6ADfKy1AZVTb2wzsi2TK-Ci8kMdaQg8W-Rfc_132LU66JfSsy9InQ61hXTLusIXMtp_js2zxHOsCVqtcRb0aLJJmvYpsbrzwOwY"
                  />
                  <div className="absolute inset-0 bg-indigo-950/60 backdrop-blur-[1px] transition-all duration-300 group-hover:bg-indigo-950/70" />
                  
                  <div className="relative z-10 p-6 text-white text-left max-w-sm">
                    <span className="font-manrope text-[10px] uppercase tracking-widest text-[#ffe088] mb-1.5 block font-bold">
                      Destaque do Dia
                    </span>
                    <h2 className="font-ebGaramond text-2xl font-bold mb-1 leading-tight">
                      Novena a Maria Desatadora dos Nós
                    </h2>
                    <p className="font-manrope text-xs opacity-90 mb-4">
                      Inicie hoje sua jornada de oração para desatar os nós da sua vida.
                    </p>
                    <button
                      onClick={startFeaturedNovena}
                      className="px-4 py-2 bg-[#fed65b] text-[#745c00] font-bold rounded-full font-manrope text-[11px] hover:scale-103 active:scale-97 transition-all tracking-wider uppercase shadow-sm cursor-pointer"
                    >
                      Começar Novena
                    </button>
                  </div>
                </section>

                {/* Moderation / Admin Controller Panel Trigger Card */}
                <section className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-xl select-none">
                  <div className="text-left space-y-1">
                    <h4 className="font-ebGaramond text-lg font-bold text-white flex items-center gap-2">
                      <Shield className="w-5 h-5 text-amber-300 fill-amber-300/10" />
                      Painel do Administrador (Moderação)
                    </h4>
                    <p className="font-manrope text-xs text-white/60 leading-relaxed max-w-md">
                      Qualquer pessoa pode postar orações na comunidade. Ative esta visão para analisar, ler e autorizar a publicação das novas preces para todos os fiéis.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      if (isAdminMode) {
                        setIsAdminMode(false);
                        localStorage.setItem("luz_e_fe_isAdmin", "false");
                      } else {
                        setAdminUser("");
                        setAdminPassword("");
                        setAdminError("");
                        setShowAdminLoginModal(true);
                      }
                    }}
                    className={`shrink-0 w-full sm:w-auto px-5 py-3 rounded-xl font-manrope text-xs font-bold uppercase tracking-widest transition-all active:scale-97 cursor-pointer ${
                      isAdminMode
                        ? "bg-amber-500 text-white shadow-lg shadow-amber-500/20"
                        : "bg-white/10 text-white/85 hover:bg-white/15"
                    }`}
                  >
                    {isAdminMode ? "🔓 Admin Ativo" : "🔒 Entrar como Admin"}
                  </button>
                </section>
              </>
            )}
          </motion.div>
        ) : (
          /* Viewing list of prayers inside a Category or a specific prayer */
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -15 }}
            className="space-y-6 pt-4"
          >
            {/* Nav Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <button
                onClick={() => {
                  if (viewingPrayer) {
                    setViewingPrayer(null);
                  } else {
                    setSelectedCategory(null);
                  }
                }}
                className="flex items-center gap-1.5 text-xs font-bold text-white/50 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Voltar
              </button>
              <h3 className="font-ebGaramond text-lg font-bold text-[#b4c6fc] italic">
                {selectedCategory.title}
              </h3>
            </div>

            {/* If a specific prayer is NOT selected yet, show list of category's prayers */}
            {!viewingPrayer ? (
              <div className="space-y-4">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs font-manrope leading-relaxed text-white/70 flex gap-2 items-start">
                  <span className="material-symbols-outlined text-amber-300 text-sm mt-0.5 font-bold">
                    info
                  </span>
                  <span>{selectedCategory.description}</span>
                </div>

                {/* Success feedback for community submission */}
                {postSuccessMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 rounded-2xl flex flex-col gap-2.5 text-left text-xs leading-relaxed font-manrope"
                  >
                    <div className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-emerald-400 text-lg font-bold">check_circle</span>
                      <div>
                        <p className="font-bold text-white text-sm">Prece Enviada para Moderação</p>
                        <p>{postSuccessMessage}</p>
                      </div>
                    </div>
                    {/* Prompt how to test admin flow */}
                    <div className="pt-2 border-t border-emerald-500/10 flex justify-between items-center bg-transparent">
                      <span className="text-[10px] text-white/40 font-semibold uppercase tracking-wider">
                        💡 Dica de teste: Ative o Painel de Moderação abaixo!
                      </span>
                      <button
                        onClick={() => setPostSuccessMessage(null)}
                        className="px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold rounded-lg transition-all active:scale-95 cursor-pointer"
                      >
                        Entendi
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Custom Creator Form for Minhas Orações */}
                {selectedCategory.id === "minhas-oracoes" && (
                  <div className="mb-4">
                    {showAddForm ? (
                      <motion.form
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-5 bg-white/5 border border-amber-500/30 rounded-2xl space-y-4 text-left shadow-lg"
                        onSubmit={handleSavePrayer}
                      >
                        <div className="flex justify-between items-center pb-2 border-b border-white/5">
                          <span className="text-xs font-bold uppercase tracking-widest text-[#feed5b] flex items-center gap-1.5 font-manrope">
                            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                            Nova Oração Pessoal
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowAddForm(false)}
                            className="text-xs text-white/40 hover:text-white"
                          >
                            Cancelar
                          </button>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-white/60 uppercase tracking-wider font-manrope">Título da Oração</label>
                          <input
                            type="text"
                            value={newPrayerTitle}
                            onChange={(e) => {
                              setNewPrayerTitle(e.target.value);
                              if (formError) setFormError("");
                            }}
                            placeholder="Ex: Oração de Agradecimento, Oração pela Família"
                            className="block w-full px-3.5 py-2.5 bg-black/30 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-manrope placeholder-white/30"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-white/60 uppercase tracking-wider font-manrope">Sua Oração / Clamor</label>
                          <textarea
                            value={newPrayerText}
                            onChange={(e) => {
                              setNewPrayerText(e.target.value);
                              if (formError) setFormError("");
                            }}
                            rows={6}
                            placeholder="Escreva sua prece de coração..."
                            className="block w-full px-3.5 py-2.5 bg-black/30 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-manrope placeholder-white/30 resize-none leading-relaxed"
                          />
                        </div>

                        {formError && (
                          <p className="text-xs text-red-400 font-semibold">{formError}</p>
                        )}

                        <button
                          type="submit"
                          className="w-full py-3 bg-[#fed65b] text-[#554000] hover:bg-[#ffe088] font-manrope text-xs font-bold rounded-xl transition-all shadow-lg shadow-amber-500/10 uppercase tracking-widest active:scale-98"
                        >
                          Salvar Localmente
                        </button>
                      </motion.form>
                    ) : (
                      <button
                        onClick={() => {
                          setShowAddForm(true);
                          setPostSuccessMessage(null);
                        }}
                        className="w-full py-3 bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 text-indigo-300 font-manrope text-xs font-bold rounded-xl transition-all active:scale-97 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/5 cursor-pointer"
                      >
                        <Plus className="w-4 h-4 text-indigo-300" />
                        POSTAR NOVA ORAÇÃO PESSOAL
                      </button>
                    )}
                  </div>
                )}

                {/* Custom Submission Form for Mural da Comunidade (Requires Admin approval) */}
                {selectedCategory.id === "comunidade-oracoes" && (
                  <div className="mb-4">
                    {showAddForm ? (
                      <motion.form
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-5 bg-white/5 border border-amber-500/30 rounded-2xl space-y-4 text-left shadow-lg"
                        onSubmit={handleSaveCommunityPrayer}
                      >
                        <div className="flex justify-between items-center pb-2 border-b border-white/5">
                          <span className="text-xs font-bold uppercase tracking-widest text-amber-300 flex items-center gap-1.5 font-manrope">
                            <Plus className="w-3.5 h-3.5" />
                            Nova Oração para o Mural da Comunidade
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowAddForm(false)}
                            className="text-xs text-white/40 hover:text-white"
                          >
                            Cancelar
                          </button>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-white/60 uppercase tracking-wider font-manrope">Título / Finalidade</label>
                          <input
                            type="text"
                            value={newPrayerTitle}
                            onChange={(e) => {
                              setNewPrayerTitle(e.target.value);
                              if (formError) setFormError("");
                            }}
                            placeholder="Ex: Oração de Cura, Pelas Famílias, Unidade da Igreja"
                            className="block w-full px-3.5 py-2.5 bg-black/30 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-manrope placeholder-white/30"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-white/60 uppercase tracking-wider font-manrope">Seu Nome e Cidade / Estado (Opcional)</label>
                          <input
                            type="text"
                            value={newPrayerAuthor}
                            onChange={(e) => setNewPrayerAuthor(e.target.value)}
                            placeholder="Ex: Clara - Porto Alegre/RS, Anônimo"
                            className="block w-full px-3.5 py-2.5 bg-black/30 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-manrope placeholder-white/30"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-white/60 uppercase tracking-wider font-manrope">Sua Oração / Intenção</label>
                          <textarea
                            value={newPrayerText}
                            onChange={(e) => {
                              setNewPrayerText(e.target.value);
                              if (formError) setFormError("");
                            }}
                            rows={5}
                            placeholder="Escreva as palavras do seu coração..."
                            className="block w-full px-3.5 py-2.5 bg-black/30 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-manrope placeholder-white/30 resize-none leading-relaxed"
                          />
                        </div>

                        {formError && (
                          <p className="text-xs text-red-400 font-semibold">{formError}</p>
                        )}

                        <div className="p-3 bg-amber-500/5 rounded-xl border border-amber-500/10 text-[11px] font-manrope text-amber-200/80 leading-relaxed space-y-1">
                          <p className="font-bold flex items-center gap-1">
                            <Shield className="w-3.5 h-3.5 text-amber-300" />
                            Nota de Moderação:
                          </p>
                          <p>Para manter o ambiente de fé acolhedor e fraterno, o Administrador avaliará, lerá e liberará sua publicação para que fique disponível para os outros usuários.</p>
                        </div>

                        <button
                          type="submit"
                          className="w-full py-3 bg-[#fed65b] text-[#554000] hover:bg-[#ffe088] font-manrope text-xs font-bold rounded-xl transition-all shadow-lg shadow-amber-500/10 uppercase tracking-widest active:scale-98 cursor-pointer"
                        >
                          Enviar ao Mural do Site
                        </button>
                      </motion.form>
                    ) : (
                      <button
                        onClick={() => {
                          setShowAddForm(true);
                          setPostSuccessMessage(null);
                        }}
                        className="w-full py-3 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 font-manrope text-xs font-bold rounded-xl transition-all active:scale-97 flex items-center justify-center gap-2 shadow-lg shadow-amber-500/5 cursor-pointer"
                      >
                        <Plus className="w-4 h-4 text-amber-300" />
                        AOS OUTROS USUÁRIOS: POSTAR ORAÇÃO NO MURAL PÚBLICO
                      </button>
                    )}
                  </div>
                )}

                {(() => {
                  const currentActivePrayers = selectedCategory.id === "minhas-oracoes" ? customPrayers : selectedCategory.prayers;
                  if (currentActivePrayers.length === 0) {
                    return (
                      <div className="p-8 text-center bg-white/5 border border-white/10 rounded-2xl space-y-3">
                        <span className="material-symbols-outlined text-4xl text-rose-300 animate-pulse leading-none">
                          favorite
                        </span>
                        <p className="font-ebGaramond text-lg text-white font-bold">Nenhuma Oração Registrada</p>
                        <p className="font-manrope text-xs text-white/50 leading-relaxed max-w-xs mx-auto">
                          Suas preces íntimas são ouvidas por Deus. Toque no botão acima para registrar sua primeira oração ou intenção pessoal.
                        </p>
                      </div>
                    );
                  }
                  return (
                    <div className="grid grid-cols-1 gap-2.5">
                      {currentActivePrayers.map((prayer, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 w-full bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all justify-between group"
                        >
                          <button
                            onClick={() => setViewingPrayer(prayer)}
                            className="flex-1 p-4 text-left flex items-center gap-3 bg-transparent cursor-pointer"
                          >
                            <span className="text-xs font-bold font-ebGaramond text-primary/60 border-r border-white/10 pr-3">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <h4 className="font-manrope text-sm font-semibold text-white/95 group-hover:text-primary transition-colors">
                              {prayer.title}
                            </h4>
                          </button>
                          
                          {selectedCategory.id === "minhas-oracoes" ? (
                            <button
                              onClick={(e) => handleDeletePrayer(index, e)}
                              className="p-4 text-white/40 hover:text-red-400 active:scale-90 transition-colors cursor-pointer"
                              title="Excluir Oração"
                            >
                              <Trash2 className="w-4.5 h-4.5" />
                            </button>
                          ) : (
                            <span className="p-4 flex items-center justify-center">
                              <ChevronRight className="w-4 h-4 text-white/30 group-hover:text-primary transition-colors" />
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
            ) : (
              /* Viewing specific prayer text */
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-xl"
              >
                <header className="border-b border-white/10 pb-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#feed5b]/80 font-manrope">
                    {selectedCategory.title}
                  </span>
                  <h3 className="font-ebGaramond text-2xl font-bold text-primary mt-1">
                    {viewingPrayer.title}
                  </h3>
                  {viewingPrayer.author && (
                    <p className="text-xs text-white/50 font-manrope mt-1.5 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[#fed65b] text-xs">person</span>
                      Por: <span className="text-[#fed65b] font-semibold">{viewingPrayer.author}</span>
                    </p>
                  )}
                </header>

                <div className="font-manrope text-base text-white/80 leading-loose text-justify space-y-4 whitespace-pre-wrap select-text">
                  {viewingPrayer.text.split("\n").map((line, lIdx) => (
                    <p key={lIdx}>{line}</p>
                  ))}
                </div>

                {/* Integration YouTube Helper Media Box */}
                {(() => {
                  const attachedUrl = prayerYoutubeMap[viewingPrayer.title] || "";
                  const attachedId = getYouTubeEmbedId(attachedUrl);

                  // If not admin and there is no video linked, hide the entire section for clean aesthetics
                  if (!isAdminMode && !attachedId) {
                    return null;
                  }

                  return (
                    <section className="bg-white/5 p-4 rounded-2xl border border-white/10 text-left font-manrope space-y-3">
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                        <span className="text-xs font-bold text-[#feed5b]/90 uppercase tracking-widest flex items-center gap-1.5 leading-none">
                          <Youtube className="w-4 h-4 text-red-500 fill-red-500/10" />
                          Trilha de Áudio ou Vídeo do YouTube
                        </span>
                        
                        {isAdminMode && (
                          <button
                            type="button"
                            onClick={() => {
                              window.open(`https://www.youtube.com/results?search_query=Oração+e+canto+de+${encodeURIComponent(viewingPrayer.title)}`, "_blank");
                            }}
                            className="self-start sm:self-auto text-[10px] bg-white/10 hover:bg-white/15 text-white/90 border border-white/10 px-2.5 py-1 rounded-lg flex items-center gap-1 transition-all cursor-pointer whitespace-nowrap"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Buscar no YouTube
                          </button>
                        )}
                      </div>

                      {attachedId ? (
                        <div className="rounded-xl overflow-hidden aspect-video border border-white/5 shadow-lg bg-black">
                          <iframe
                            width="100%"
                            height="100%"
                            src={`https://www.youtube.com/embed/${attachedId}`}
                            title={`Vídeo para ${viewingPrayer.title}`}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            referrerPolicy="no-referrer-when-downgrade"
                            className="w-full h-full"
                          ></iframe>
                        </div>
                      ) : (
                        <p className="text-xs text-white/50 leading-relaxed font-manrope font-light">
                          Quer rezar ouvindo um canto, missa ou oração com voz de fundo? Procure no YouTube e linke o vídeo/áudio aqui para ficar guardado no seu site!
                        </p>
                      )}

                      {isAdminMode && (
                        <>
                          {showLinkYoutubeInput ? (
                            <div className="space-y-2 pt-2 border-t border-white/5">
                              <span className="block text-[10px] font-bold text-amber-300 uppercase tracking-wider">Linkar Vídeo do YouTube (Admin)</span>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={tempYoutubeUrl}
                                  onChange={(e) => setTempYoutubeUrl(e.target.value)}
                                  placeholder="Cole o endereço do vídeo (ex: https://www.youtube.com/watch?v=...)"
                                  className="flex-grow px-3 py-2 bg-black/45 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 font-manrope placeholder-white/30"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    const parsedId = getYouTubeEmbedId(tempYoutubeUrl);
                                    if (parsedId) {
                                      const updated = { ...prayerYoutubeMap, [viewingPrayer.title]: tempYoutubeUrl };
                                      setPrayerYoutubeMap(updated);
                                      localStorage.setItem("luz_e_fe_prayer_youtube_map", JSON.stringify(updated));
                                      setShowLinkYoutubeInput(false);
                                    } else if (!tempYoutubeUrl.trim()) {
                                      const updated = { ...prayerYoutubeMap };
                                      delete updated[viewingPrayer.title];
                                      setPrayerYoutubeMap(updated);
                                      localStorage.setItem("luz_e_fe_prayer_youtube_map", JSON.stringify(updated));
                                      setShowLinkYoutubeInput(false);
                                    } else {
                                      alert("Endereço do YouTube inválido.");
                                    }
                                  }}
                                  className="px-4 py-2 bg-[#fed65b] text-[#554000] font-bold rounded-xl text-xs font-manrope transition-all active:scale-95 cursor-pointer hover:bg-[#ffe088] shrink-0"
                                >
                                  Salvar
                                </button>
                              </div>
                              <div className="flex justify-between items-center text-[10px] text-white/40">
                                <span>Suporta qualquer clipe de música oracional ou gravação litúrgica</span>
                                <button
                                  type="button"
                                  onClick={() => setShowLinkYoutubeInput(false)}
                                  className="text-amber-300 hover:underline cursor-pointer"
                                >
                                  Cancelar
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex justify-between items-center pt-2 border-t border-white/5 text-xs">
                              <span className="text-[11px] text-white/60">
                                {attachedId ? "✔️ Vídeo integrado com esta oração com sucesso!" : "Nenhum link ativo atualmente"}
                              </span>
                              
                              <button
                                type="button"
                                onClick={() => {
                                  setTempYoutubeUrl(attachedUrl);
                                  setShowLinkYoutubeInput(true);
                                }}
                                className="text-[11px] text-[#fed65b] font-bold hover:underline flex items-center gap-1 cursor-pointer"
                              >
                                <LinkIcon className="w-3.5 h-3.5" />
                                {attachedId ? "Mudar Vídeo" : "Anexar Vídeo"}
                              </button>
                            </div>
                          )}

                          {attachedId && (
                            <button
                              type="button"
                              onClick={() => {
                                const updated = { ...prayerYoutubeMap };
                                delete updated[viewingPrayer.title];
                                setPrayerYoutubeMap(updated);
                                localStorage.setItem("luz_e_fe_prayer_youtube_map", JSON.stringify(updated));
                                setTempYoutubeUrl("");
                              }}
                              className="text-[9px] text-rose-400 hover:text-red-300 hover:underline block cursor-pointer transition-colors text-left"
                            >
                              ✖ Desvincular e remover player desta oração
                            </button>
                          )}
                        </>
                      )}
                    </section>
                  );
                })()}

                {/* Administration Action Controls for Pending Prayers */}
                {selectedCategory.id === "admin-mod-oracoes" && (
                  <div className="p-4 bg-amber-400/10 border border-amber-400/30 rounded-xl space-y-3.5 text-left">
                    <p className="text-xs font-manrope text-amber-200/90 leading-relaxed flex items-start gap-2">
                      <ShieldAlert className="w-4.5 h-4.5 text-amber-300 shrink-0 mt-0.5 animate-pulse" />
                      <span>
                        <strong>AÇÃO DE CONTROLE:</strong> Esta nova prece foi enviada pela comunidade. Leia com atenção e verifique o conteúdo. Deseja liberar a publicação desta oração no mural público ou deseja rejeitá-la?
                      </span>
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <button
                        onClick={() => handleApprovePrayer(viewingPrayer.id)}
                        className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-manrope text-xs font-bold rounded-xl transition-all hover:scale-102 flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/10 cursor-pointer"
                      >
                        <Check className="w-4 h-4 text-white" />
                        ✔️ AUTORIZAR E PUBLICAR
                      </button>
                      <button
                        onClick={() => handleRejectPrayer(viewingPrayer.id)}
                        className="py-3 px-5 bg-rose-500/10 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 font-manrope text-xs font-bold rounded-xl transition-all hover:scale-102 flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <X className="w-4 h-4 text-rose-400" />
                        REJEITAR PRECE
                      </button>
                    </div>
                  </div>
                )}

                <div className="pt-6 border-t border-white/10 flex justify-between items-center">
                  <button
                    onClick={async () => {
                      const suffix = viewingPrayer.author ? `\n\nPor: ${viewingPrayer.author}` : "";
                      await navigator.clipboard.writeText(`*${viewingPrayer.title}*\n\n${viewingPrayer.text}${suffix}\n\nLuz e Fé`);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider leading-none shadow-lg transition-all flex items-center gap-1.5 ${
                      copied 
                        ? "bg-green-600 text-white shadow-green-500/15" 
                        : "bg-indigo-500 hover:bg-indigo-400 text-white shadow-indigo-500/20 active:scale-97"
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5 fill-current" />
                    {copied ? "COPIADO!" : "COPIAR TEXTO"}
                  </button>

                  <button
                    onClick={() => setViewingPrayer(null)}
                    className="text-xs text-white/50 font-semibold hover:text-white cursor-pointer hover:underline"
                  >
                    Ver Outras Orações
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Admin Validation Password Modal */}
      <AnimatePresence>
        {showAdminLoginModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAdminLoginModal(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-[#121824] border border-white/10 rounded-2xl p-6 shadow-2xl z-10 w-full max-w-sm text-left"
            >
              <button
                onClick={() => setShowAdminLoginModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 text-white/50 active:scale-95 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6" />
              </div>

              <h3 className="font-ebGaramond text-xl font-bold text-white">Autenticação do Admin</h3>
              <p className="font-manrope text-xs text-white/60 mt-1">
                Introduza os dados de administrador para autorizar preces enviadas pelos fiéis.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (adminUser === "admin" && adminPassword === "luzefe313") {
                    setIsAdminMode(true);
                    localStorage.setItem("luz_e_fe_isAdmin", "true");
                    setShowAdminLoginModal(false);
                  } else {
                    setAdminError("Usuário ou senha incorretos. Tente novamente.");
                  }
                }}
                className="mt-4 space-y-3.5"
              >
                <div>
                  <label className="block font-manrope text-[10px] font-bold text-white/50 uppercase tracking-wider mb-1.5">
                    Usuário do Sistema
                  </label>
                  <input
                    type="text"
                    value={adminUser}
                    onChange={(e) => setAdminUser(e.target.value)}
                    placeholder="Ex: admin"
                    required
                    className="w-full bg-white/5 border border-white/10 px-3 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 font-manrope text-white placeholder:text-white/30"
                  />
                </div>

                <div>
                  <label className="block font-manrope text-[10px] font-bold text-white/50 uppercase tracking-wider mb-1.5">
                    Senha de Segurança
                  </label>
                  <input
                    type="password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full bg-white/5 border border-white/10 px-3 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 font-manrope text-white placeholder:text-white/30"
                  />
                </div>

                {adminError && (
                  <p className="font-manrope text-[11px] font-bold text-rose-400 mt-1 animate-pulse">
                    ⚠️ {adminError}
                  </p>
                )}

                <div className="pt-2 text-[10px] text-white/50 leading-normal block text-justify select-text border-t border-white/10 mt-2">
                  <span className="text-[#fcd34d] font-bold uppercase">🔐 Credenciais de Teste:</span><br />
                  Usuário: <code className="bg-white/10 text-white px-1 py-0.5 rounded text-[9px] font-mono">admin</code> | Senha: <code className="bg-white/10 text-white px-1 py-0.5 rounded text-[9px] font-mono">luzefe313</code>
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-400 text-white py-3 rounded-xl font-manrope text-xs font-bold uppercase tracking-widest mt-4 shadow-lg shadow-amber-500/20 active:scale-97 transition-all cursor-pointer text-center"
                >
                  Confirmar Acesso
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
