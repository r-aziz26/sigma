import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, Calendar, BookOpen, Loader2, 
  ChevronRight, ChevronLeft 
} from "lucide-react"; 

/* ----------------------------------------------
   🔥 HELPER: OPTIMASI GAMBAR
------------------------------------------------ */
const getOptimizedUrl = (url: string | undefined, width = 1200) => {
  if (!url) return "";
  if (!url.includes("cloudinary.com")) return url;
  return url.replace("/upload/", `/upload/w_${width},q_auto,f_auto/`);
};

/* ----------------------------------------------
   VARIANTS ANIMASI
------------------------------------------------ */
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  enter: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};


const ArticlePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [article, setArticle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  // Pengaturan Pagination (Berapa paragraf per halaman)
  const paragraphsPerPage = 6;

  useEffect(() => {
    window.scrollTo(0, 0);
    const API_URL = import.meta.env.VITE_API_URL;
    const TOKEN = import.meta.env.VITE_API_TOKEN;

    const fetchDetail = async () => {
      try {
        const res = await fetch(`${API_URL}/api/articles/${id}`, {
          headers: { Authorization: `Bearer ${TOKEN}` }
        });
        const data = await res.json();
        setArticle(data.data || data);
      } catch (err) {
        console.error("Gagal load artikel:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#1B254B]">
        <Loader2 className="animate-spin text-[#4318FF] w-10 h-10 mb-4" />
        <p className="text-white/60 font-bold animate-pulse text-[10px] tracking-widest">MEMBUKA CATATAN...</p>
      </div>
    );
  }

  if (!article) return null;

  // --- LOGIC PAGINATION ---
  const allParagraphs = article.content?.trim().split("\n").filter((p: string) => p.trim() !== "") || [];
  const totalPages = Math.ceil(allParagraphs.length / paragraphsPerPage);
  const indexOfLastPara = currentPage * paragraphsPerPage;
  const indexOfFirstPara = indexOfLastPara - paragraphsPerPage;
  const currentParagraphs = allParagraphs.slice(indexOfFirstPara, indexOfLastPara);

  const postDate = new Date(article.createdAt || new Date()).toLocaleDateString("id-ID", {
    day: "numeric", month: "long", year: "numeric",
  });

  return (
    <div className="min-h-screen relative font-sans text-[#1B254B] overflow-x-hidden bg-white">
      
      {/* --- HERO IMAGE --- */}
      <div className="fixed top-0 left-0 w-full h-[55vh] z-0">
         <div 
            className="absolute inset-0 bg-cover bg-center scale-105"
            style={{ backgroundImage: `url(${getOptimizedUrl(article.image)})` }}
         />
         <div className="absolute inset-0 bg-gradient-to-b from-[#1B254B]/70 via-[#1B254B]/40 to-[#1B254B]" />
      </div>

      <div className="relative z-10 w-full flex flex-col min-h-screen">
        
        {/* --- HEADER --- */}
        <div className="px-5 md:px-12 pt-6 mb-10">
            <button
              onClick={() => navigate('/articles')}
              className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full text-white text-xs font-bold hover:bg-white/20 transition-all mb-8 border border-white/20"
            >
              <ArrowLeft size={14} /> Kembali
            </button>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-white max-w-3xl">
                <div className="flex items-center gap-2 mb-4 opacity-90">
                    <span className="px-3 py-1 bg-[#4318FF] rounded-full text-[9px] font-black uppercase tracking-widest border border-white/20">
                       <BookOpen size={10} className="inline mr-1" /> Artikel
                    </span>
                    <span className="text-[10px] font-bold opacity-70">| {totalPages} Halaman</span>
                </div>

                <h1 className="text-3xl md:text-5xl font-black leading-tight mb-4 tracking-tighter italic">
                  {article.title}
                </h1>

                <div className="flex items-center gap-3 text-white/60 text-[10px] font-bold uppercase tracking-widest">
                    <Calendar size={12} className="text-[#4318FF]" /> {postDate}
                </div>
            </motion.div>
        </div>

        {/* --- CONTENT CARD --- */}
        <motion.main
          variants={containerVariants} initial="hidden" animate="enter"
          className="flex-grow w-full relative z-20 mt-6" 
        >
           <div className="bg-white min-h-[60vh] w-full rounded-t-[2.5rem] md:rounded-t-[4rem] shadow-2xl relative border-t border-white/50 pb-20">
               
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-[#F4F7FE] rounded-full mt-6" />

               <div className="px-6 md:px-24 lg:px-56 py-16 md:py-20">
                   
                   {/* Teks Artikel dengan Font yang Lebih Kecil & Rapi */}
                   <AnimatePresence mode="wait">
                     <motion.div 
                        key={currentPage}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.4 }}
                        className="w-full text-[#1B254B] leading-[1.8]"
                      >
                        {currentParagraphs.map((p: string, idx: number) => {
                          const isFirstParaOnFirstPage = currentPage === 1 && idx === 0;
                          return (
                            <p
                              key={idx}
                              className={`w-full text-justify mb-6 ${
                                isFirstParaOnFirstPage
                                  ? "text-lg md:text-xl font-bold text-[#1B254B] first-letter:text-6xl first-letter:font-black first-letter:text-[#4318FF] first-letter:mr-2 first-letter:float-left first-letter:leading-[0.85] mb-8 italic"
                                  : "text-sm md:text-base text-[#707EAE] font-medium"
                              }`}
                            >
                              {p.trim()}
                            </p>
                          );
                        })}
                     </motion.div>
                   </AnimatePresence>

                   {/* --- PAGINATION CONTROLS --- */}
                   {totalPages > 1 && (
                     <div className="mt-12 flex flex-col items-center gap-4">
                        <div className="flex items-center gap-6">
                            <button 
                              disabled={currentPage === 1}
                              onClick={() => { setCurrentPage(prev => prev - 1); window.scrollTo(0, 400); }}
                              className={`p-3 rounded-full border transition-all ${currentPage === 1 ? 'opacity-20 cursor-not-allowed' : 'hover:bg-[#4318FF] hover:text-white border-[#4318FF] text-[#4318FF]'}`}
                            >
                              <ChevronLeft size={20} />
                            </button>

                            <span className="text-xs font-bold text-[#A3AED0] uppercase tracking-widest">
                              Halaman {currentPage} <span className="opacity-30 mx-1">/</span> {totalPages}
                            </span>

                            <button 
                              disabled={currentPage === totalPages}
                              onClick={() => { setCurrentPage(prev => prev + 1); window.scrollTo(0, 400); }}
                              className={`p-3 rounded-full border transition-all ${currentPage === totalPages ? 'opacity-20 cursor-not-allowed' : 'hover:bg-[#4318FF] hover:text-white border-[#4318FF] text-[#4318FF]'}`}
                            >
                              <ChevronRight size={20} />
                            </button>
                        </div>
                        <p className="text-[9px] font-bold text-[#A3AED0] uppercase tracking-tighter italic">Lanjut baca di halaman berikutnya</p>
                     </div>
                   )}

                   <div className="mt-16 pt-10 border-t border-[#F4F7FE] text-center">
                     <p className="text-[#A3AED0] text-[9px] font-bold uppercase tracking-[0.3em]">Signature of SigmaApp</p>
                   </div>
               </div>
           </div>
        </motion.main>
      </div>
    </div>
  );
};

export default ArticlePage;