import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

// --- HELPER OPTIMASI GAMBAR (Biar slidernya gak berat, Sayang) ---
const getOptimizedUrl = (url: string | undefined, width = 400) => {
  if (!url) return "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400";
  if (!url.includes("cloudinary.com")) return url;
  return url.replace("/upload/", `/upload/w_${width},q_auto,f_auto/`);
};

const PerkembanganSlider: React.FC = () => {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // --- FETCH DATA ASLI DARI MYSQL ---
  useEffect(() => {
    const API_URL = import.meta.env.VITE_API_URL;
    const TOKEN = import.meta.env.VITE_API_TOKEN;

    fetch(`${API_URL}/api/articles`, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    })
      .then(res => res.json())
      .then(data => {
        // Kita ambil semua artikel, urutkan biar rapi
        const sortedData = Array.isArray(data) ? data : (data.data || []);
        setArticles(sortedData);
      })
      .catch(err => console.error("Slider macet, Sayang:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-2 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header Ringkas - Pake warna signature kita */}
        <div className="mb-3 px-2 flex items-center gap-2">
            <h2 className="text-xl md:text-2xl font-bold text-[#1B254B]">
               Jejak <span className="text-[#4318FF]">Langkah</span>
            </h2>
            <Sparkles size={16} className="text-[#4318FF] animate-pulse" />
        </div>

        {/* Container Scroll */}
        <div className="
            flex gap-4 overflow-x-auto snap-x snap-mandatory pb-6 px-2
            scrollbar-none md:scrollbar-thin scrollbar-thumb-[#4318FF]/20 scrollbar-track-transparent
          "
        >
          {loading ? (
            // Loading State (Skeleton ala-ala)
            [1, 2, 3].map((i) => (
              <div key={i} className="w-48 md:w-52 h-56 bg-white/20 animate-pulse rounded-[1.5rem] shrink-0" />
            ))
          ) : articles.length > 0 ? (
            articles.map((art) => (
              <motion.div
                key={art.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.4 }}
                className="flex-shrink-0 snap-center"
              >
                {/* Link disesuaikan ke /articles/:id sesuai App.tsx */}
                <Link to={`/articles/${art.id}`} className="block w-48 md:w-52 group">
                  <div className="
                      h-full rounded-[1.5rem] p-3
                      bg-white/60 backdrop-blur-xl 
                      border border-white/80 shadow-[0px_18px_40px_0px_rgba(112,144,176,0.08)]
                      hover:shadow-[0px_20px_50px_0px_rgba(112,144,176,0.15)]
                      hover:bg-white transition-all duration-500
                      flex flex-col relative overflow-hidden
                    "
                  >
                    {/* Efek kilauan pas hover */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#4318FF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    
                    {/* IMAGE (Kecil tapi Tajam) */}
                    <div className="relative h-28 w-full rounded-[1rem] overflow-hidden mb-3 shadow-sm z-10">
                      <img 
                        src={getOptimizedUrl(art.image, 400)} 
                        alt={art.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      {/* Badge "Read" */}
                      <div className="absolute bottom-2 left-2 bg-[#1B254B]/70 backdrop-blur-sm px-2 py-0.5 rounded-md">
                         <span className="text-[8px] font-bold text-white uppercase tracking-tighter">Santri Path</span>
                      </div>
                    </div>

                    {/* CONTENT */}
                    <div className="flex flex-col flex-grow z-10">
                      <h3 className="text-xs md:text-sm font-extrabold text-[#1B254B] mb-1.5 leading-tight line-clamp-1 group-hover:text-[#4318FF] transition-colors">
                          {art.title}
                      </h3>
                      
                      <p className="text-[10px] text-[#707EAE] font-medium leading-relaxed line-clamp-2 mb-3">
                        {art.content}
                      </p>

                      {/* Action Icon */}
                      <div className="mt-auto flex items-center justify-between">
                         <span className="text-[8px] font-bold text-[#A3AED0] uppercase">Lihat Detail</span>
                         <div className="w-7 h-7 rounded-full bg-[#F4F7FE] flex items-center justify-center text-[#4318FF] shadow-sm group-hover:bg-[#4318FF] group-hover:text-white transition-all duration-300">
                            <ArrowRight size={12} strokeWidth={3} />
                         </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))
          ) : (
            <div className="p-10 text-[#A3AED0] text-xs font-bold italic">Belum ada jejak langkah...</div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PerkembanganSlider;