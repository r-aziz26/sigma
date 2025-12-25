import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";

interface ArticleCardProps {
  title: string;
  subtitle: string; // Bisa diisi tanggal atau kategori
  image: string;
  excerpt: string;
  articleId: string;
}

const ArticleCard: React.FC<ArticleCardProps> = ({
  title,
  subtitle,
  image,
  excerpt,
  articleId,
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (!articleId) return;
    //  Aku ganti rutenya biar sinkron sama App.tsx kita ya, Sayang
    navigate(`/articles/${articleId}`); 
  };

  return (
    <div
      onClick={handleClick}
      className="
        group relative w-full h-80 rounded-[2.5rem] overflow-hidden cursor-pointer
        bg-white shadow-[0px_18px_40px_0px_rgba(112,144,176,0.12)] 
        hover:shadow-[0px_20px_50px_0px_rgba(112,144,176,0.2)]
        transition-all duration-500 hover:-translate-y-2 border border-white
      "
    >
      {/* --- BACKGROUND IMAGE --- */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <img
          src={image || "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800"}
          alt={title}
          className="
            w-full h-full object-cover
            transition-transform duration-700 group-hover:scale-110
          "
          loading="lazy"
        />
        {/* Overlay Gradient: Navy Tone biar makin seksi */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B254B] via-[#1B254B]/40 to-transparent opacity-90" />
      </div>

      {/* --- FLOATING BADGE --- */}
      <div className="absolute top-5 left-5 z-20">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full shadow-sm">
          <Calendar size={12} className="text-white" />
          <span className="text-[10px] font-bold text-white uppercase tracking-wider">
            {subtitle}
          </span>
        </div>
      </div>

      {/* --- CONTENT BOTTOM --- */}
      <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col items-start z-20">
        
        {/* Title: Pake warna putih bersih */}
        <h3 className="text-xl font-bold text-white leading-tight mb-2 line-clamp-2 group-hover:text-blue-200 transition-colors">
          {title}
        </h3>

        {/* Excerpt: Deskripsi halus */}
        <p className="text-xs text-white/70 line-clamp-2 mb-5 leading-relaxed font-medium">
          {excerpt}
        </p>

        {/* --- ACTION BUTTON: Electric Blue Touch! 💦 --- */}
        <div className="w-full flex justify-end">
           <div className="
             w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/30 
             flex items-center justify-center text-white
             transition-all duration-300 
             group-hover:bg-[#4318FF] group-hover:border-[#4318FF] group-hover:rotate-[-45deg]
             group-hover:scale-110 shadow-lg
           ">
              <ArrowRight size={20} strokeWidth={2.5} />
           </div>
        </div>
        
      </div>
    </div>
  );
};

export default ArticleCard;