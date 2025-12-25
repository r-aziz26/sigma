import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  Edit,
  Trash2,
  MapPin,
  Calendar,
  Instagram,
  MessageCircle,
  X,
  User,
  AlertCircle // Ikon buat warning
} from "lucide-react";

import { Student, StudentCategory } from "../types";
import { STUDENT_CATEGORIES } from "../utils/constants";
import { useAuth } from "../context/AuthContext";

// --- HELPERS ---
const getOptimizedUrl = (url: string | undefined, width = 1000) => {
  if (!url) return "";
  if (!url.includes("cloudinary.com")) return url;
  return url.replace("/upload/", `/upload/w_${width},q_auto,f_auto/`);
};

const formatWhatsAppNumber = (phone: string | undefined) => {
  if (!phone) return "";
  let cleanPhone = phone.replace(/\D/g, "");
  if (cleanPhone.startsWith("0")) {
    cleanPhone = "62" + cleanPhone.slice(1);
  }
  return cleanPhone;
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.toLocaleDateString("id-ID", { month: "short" }).toUpperCase();
  const year = date.getFullYear();
  return `${day} ${month}. ${year}`;
};

// 🔥 FUNGSI HITUNG UMUR
const calculateAge = (dateString: string) => {
  const birthDate = new Date(dateString);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};

const StudentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  
  const [student, setStudent] = useState<Student | null>(null);
  const [showMap, setShowMap] = useState(false);

  const previousCategory = location.state?.category || null;
  const handleBack = () => {
    if (previousCategory) {
      navigate("/students", { state: { category: previousCategory } });
    } else {
      navigate("/students");
    }
  };

  useEffect(() => {
    const API_URL = import.meta.env.VITE_API_URL;
    const TOKEN = import.meta.env.VITE_API_TOKEN;

    fetch(`${API_URL}/api/students/${id}`, {
      headers: { Authorization: `Bearer ${TOKEN}` },
    })
      .then((res) => res.json())
      .then((data) => setStudent(data))
      .catch((err) => console.error("Error fetching data sayang:", err));
  }, [id]);

  const handleDelete = async () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const TOKEN = import.meta.env.VITE_API_TOKEN;

    if (window.confirm("Yakin mau hapus data ini? 🥺")) {
      try {
        await fetch(`${API_URL}/api/students/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${TOKEN}` },
        });
        navigate("/students", { state: { category: previousCategory } });
      } catch (err) {
        alert(err);
      }
    }
  };

  if (!student) {
    return (
      <div className="h-screen bg-black flex items-center justify-center text-white font-medium">
        <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          loading...
        </motion.div>
      </div>
    );
  }

  const category = STUDENT_CATEGORIES[student.category as StudentCategory] || { label: "Umum" };
  const displayImage = getOptimizedUrl(student.photo) || "https://via.placeholder.com/400x800?text=No+Image";

  return (
    <div className="w-full h-screen bg-black font-sans text-white relative overflow-hidden flex flex-col">
      
      {/* ----------------------------------------------------
          1. IMAGE SECTION
      ------------------------------------------------------ */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-full h-[60vh] md:h-[65vh] shrink-0"
      >
        <img 
          src={displayImage} 
          alt={student.name} 
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

        {/* Navbar */}
        <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start z-20">
          <div className="flex items-center gap-4">
            <button onClick={handleBack} className="text-white/90 hover:text-white transition-colors bg-black/20 p-2 rounded-full backdrop-blur-sm">
              <ArrowLeft size={24} />
            </button>
            <span className="px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white/90 text-sm font-bold uppercase tracking-wider">
              {category.label}
            </span>
          </div>
          
          {user?.role === "admin" && (
            <div className="flex gap-3">
              <button onClick={() => navigate(`/students/edit/${student.id}`)} className="text-white/80 hover:text-blue-400 bg-black/20 p-2 rounded-full"><Edit size={20} /></button>
              <button onClick={handleDelete} className="text-white/80 hover:text-red-400 bg-black/20 p-2 rounded-full"><Trash2 size={20} /></button>
            </div>
          )}
        </div>
      </motion.div>

      {/* ----------------------------------------------------
          2. CONTENT SECTION
      ------------------------------------------------------ */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="relative -mt-24 z-10 px-8 flex flex-col grow"
      >
        {/* NAMA & AYAH */}
        <div className="mb-2">      
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-white mb-2 capitalize">
            {student.name}
          </h1>
          
          <div className="flex items-center gap-2 text-white/70 font-medium text-lg md:text-xl">
             <User size={18} className="opacity-80" />
             <p className="capitalize">Bin {student.fatherName}</p>
          </div>
        </div>

        {/* TANGGAL & UMUR */}
        <div className="mb-2 mt-3 flex items-center gap-3">
          <div className="w-10 h-[2px] bg-yellow-500" /> 
          <div className="flex items-center gap-2 text-base md:text-lg font-medium tracking-wide text-white/90">
             <Calendar size={18} />
             <span>{formatDate(student.birthDate)}</span>
             <span className="text-white/40 mx-1">•</span>
             <span className="text-yellow-400 font-bold">
                {calculateAge(student.birthDate)} Tahun
             </span>
          </div>
        </div>

        {/* ALAMAT */}
        <div className="mb-4 flex items-start gap-2 text-white/80 text-sm md:text-base max-w-md leading-relaxed font-light">
          <MapPin size={18} className="shrink-0 mt-0.5 text-white/50" />
          <p className="line-clamp-2">{student.address}</p>
        </div>

        {/* QUOTES */}
        <div className="w-full">
          <p className="text-white/90 text-sm md:text-base italic leading-relaxed border-l-2 border-yellow-500 pl-4 line-clamp-3">
            "{student.quotes || "Tidak ada kata-kata, tapi tatapannya sudah bicara."}"
          </p>
        </div>

        {/* ICONS ACTION */}
        <div className="flex gap-8 items-center mt-4">
          <button 
             onClick={() => student.whatsapp && window.open(`https://wa.me/${formatWhatsAppNumber(student.whatsapp)}`, '_blank')}
             className="group flex flex-col items-center gap-1.5 text-[#25D366] hover:text-[#1fae53] transition-colors"
          >
             <MessageCircle size={28} strokeWidth={2} />
             <span className="text-[10px] uppercase tracking-widest font-bold">Chat</span>
          </button>

          <button 
             onClick={() => setShowMap(true)}
             className="group flex flex-col items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors"
          >
             <MapPin size={28} strokeWidth={2} />
             <span className="text-[10px] uppercase tracking-widest font-bold">Lokasi</span>
          </button>

          {student.instagram && (
            <button 
               onClick={() => window.open(`https://instagram.com/${student.instagram}`, '_blank')}
               className="group flex flex-col items-center gap-1.5 text-pink-500 hover:text-pink-400 transition-colors"
            >
               <Instagram size={28} strokeWidth={2} />
               <span className="text-[10px] uppercase tracking-widest font-bold">IG</span>
            </button>
          )}
        </div>

        {/* 🔥 FOOTER WARNING BARU 🔥 */}
        <div className="mt-auto pb-6 w-full opacity-0 animate-[fadeIn_1s_ease-in_forwards]" style={{ animationDelay: '0.8s' }}>
          <div className="border-t border-white/10 pt-4 flex items-center justify-center gap-2 text-white/30 text-[10px] md:text-xs font-light tracking-wide hover:text-white/50 transition-colors cursor-default">
             <AlertCircle size={12} />
             <p>Jika data salah, harap hubungi admin segera.</p>
          </div>
        </div>

      </motion.div>

      {/* MODAL MAPS */}
      <AnimatePresence>
        {showMap && (
          <motion.div 
            className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-end md:items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
            onClick={() => setShowMap(false)}
          >
            <motion.div 
              className="bg-[#121212] border border-white/10 text-white w-full md:w-[500px] rounded-3xl p-6 shadow-2xl relative"
              initial={{ y: 50, scale: 0.95 }} animate={{ y: 0, scale: 1 }} exit={{ y: 50, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Lokasi Detail</h3>
                <button onClick={() => setShowMap(false)} className="bg-white/5 p-2 rounded-full hover:bg-white/10"><X size={20}/></button>
              </div>
              <div className="bg-black/50 p-4 rounded-xl mb-6 border border-white/5">
                <p className="text-gray-300 font-light leading-relaxed text-base">{student.address}</p>
              </div>
              {student.mapsUrl ? (
                <button 
                  onClick={() => window.open(student.mapsUrl, "_blank")} 
                  className="w-full bg-white text-black py-3 rounded-xl font-bold text-sm hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                >
                  <MapPin size={18} /> Buka di Google Maps
                </button>
              ) : (
                <div className="text-center py-4 text-gray-500 text-xs">Link Maps tidak tersedia</div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StudentDetail;