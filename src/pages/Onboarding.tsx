import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, BookOpen, Users, Loader2 } from "lucide-react";

// Data Slide (Icon color updated to Blue)
const SLIDES = [
  {
    id: 1,
    title: "Selamat Datang di SIGMA",
    desc: "Sistem Informasi Digital Terpadu untuk Pesantren. Kelola data dengan sentuhan modern.",
    // Ilustrasi aku biarkan generic, nanti sesuaikan sama aset 3D biru kamu ya
    image: "https://cdni.iconscout.com/illustration/premium/thumb/female-teacher-teaching-students-2872635-2389656.png", 
    icon: <Sparkles className="w-6 h-6 text-blue-500" />,
  },
  {
    id: 2,
    title: "Fitur Islami Lengkap",
    desc: "Kalkulator Waris, Zakat, hingga Digital Falak. Semua kebutuhan umat dalam satu genggaman.",
    image: "https://cdni.iconscout.com/illustration/premium/thumb/muslim-woman-reading-book-4550346-3775473.png",
    icon: <BookOpen className="w-6 h-6 text-blue-500" />,
  },
  {
    id: 3,
    title: "Komunitas & Edukasi",
    desc: "Terhubung dengan asatidz dan pantau perkembangan pendidikan santri dengan mudah.",
    image: "https://cdni.iconscout.com/illustration/premium/thumb/muslim-family-4926117-4106480.png",
    icon: <Users className="w-6 h-6 text-blue-500" />,
  },
];

const Onboarding: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  const [direction, setDirection] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const preloadLogin = async () => {
      try {
        await import("../pages/Login");
      } catch (error) {
        console.error("Oops, preload failed", error);
      }
    };
    preloadLogin();
  }, []);

  const handleFinish = () => {
    setIsLoading(true);
    localStorage.setItem("hasSeenOnboarding", "true");
    setTimeout(() => {
        navigate("/login");
    }, 500);
  };

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    } else {
      handleFinish();
    }
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
    }),
    center: { zIndex: 1, x: 0, opacity: 1, scale: 1 },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    // CHANGE: bg-[#FDF2F4] -> bg-[#F0F7FF] (Soft Blue)
    <div className="min-h-screen relative flex flex-col font-sans bg-[#F0F7FF] overflow-hidden text-gray-800">
      
      {/* --- Background Decor (Abstract Blue Waves) --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         {/* CHANGE: Gradient from pink -> blue */}
         <div className="absolute top-0 left-0 w-full h-[60%] bg-gradient-to-b from-blue-100/60 to-transparent" />
         
         {/* CHANGE: Decor color text-pink-200 -> text-blue-200 */}
         <svg className="absolute top-0 right-0 opacity-40 text-blue-200 w-96 h-96 transform translate-x-1/3 -translate-y-1/4" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="currentColor" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-5.3C93.5,8.6,82.2,21.5,70.9,32.4C59.6,43.3,48.3,52.2,36.2,59.3C24.1,66.4,11.2,71.7,-1.2,73.8C-13.6,75.9,-26.4,74.8,-37.6,68.2C-48.8,61.6,-58.4,49.5,-66.4,36.3C-74.4,23.1,-80.8,8.8,-79.9,-5.1C-79,-19,-70.8,-32.5,-60.1,-43.3C-49.4,-54.1,-36.2,-62.2,-22.9,-69.8C-9.6,-77.4,3.8,-84.5,17.2,-84.5C30.5,-84.5,43.8,-77.4,44.7,-76.4Z" transform="translate(100 100)" />
         </svg>
      </div>

      {/* --- Top Bar --- */}
      <div className="relative z-20 flex justify-between items-center px-6 pt-8 pb-4">
        <h1 className="text-xl font-bold tracking-tight text-slate-900">SIGMA</h1>
        <button
            onClick={handleFinish}
            disabled={isLoading}
            className="text-sm font-medium text-slate-400 hover:text-slate-800 transition-colors"
        >
            Skip
        </button>
      </div>

      {/* --- Content Area --- */}
      <div className="flex-1 flex flex-col relative z-10">
        
        {/* Gambar / Ilustrasi 3D */}
        <div className="flex-1 flex items-center justify-center relative w-full max-h-[50vh]">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.3 } }}
              className="absolute inset-0 flex items-center justify-center p-6"
            >
                <img 
                    src={SLIDES[currentIndex].image} 
                    alt="Illustration"
                    className="w-full h-full max-h-[350px] object-contain drop-shadow-xl"
                    onError={(e) => (e.currentTarget.src = 'https://placehold.co/400x400/png?text=Illustration')}
                />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* --- Bottom Sheet / Card UI --- */}
        <div className="bg-white rounded-t-[2.5rem] shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.05)] pt-10 px-8 pb-8 min-h-[40vh] flex flex-col justify-between relative">
            
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-gray-200 rounded-full" />

            {/* Text Content */}
            <div className="text-left mt-2">
                 <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                    >
                        <h2 className="text-4xl font-extrabold text-slate-900 mb-4 leading-[1.15]">
                           <span className="block">{SLIDES[currentIndex].title.split(" ").slice(0, 2).join(" ")}</span>
                           <span className="block">{SLIDES[currentIndex].title.split(" ").slice(2).join(" ")}</span>
                        </h2>
                        <p className="text-slate-500 text-lg leading-relaxed pr-4">
                           {SLIDES[currentIndex].desc}
                        </p>
                    </motion.div>
                 </AnimatePresence>
            </div>

            {/* Action Area */}
            <div className="mt-8 flex flex-col gap-6">
                 {/* Dots Indicator */}
                <div className="flex gap-2">
                    {SLIDES.map((_, idx) => (
                    <motion.div
                        key={idx}
                        animate={{
                            width: idx === currentIndex ? 32 : 8,
                            // Ganti warna dot aktif jadi biru tua atau tetap hitam untuk elegan
                            backgroundColor: idx === currentIndex ? "#0F172A" : "#CBD5E1",
                        }}
                        className="h-2 rounded-full transition-all duration-300 cursor-pointer"
                        onClick={() => {
                            if (!isLoading) {
                                setDirection(idx > currentIndex ? 1 : -1);
                                setCurrentIndex(idx);
                            }
                        }}
                    />
                    ))}
                </div>

                {/* Main Button */}
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleNext}
                    disabled={isLoading}
                    // Tetap hitam (#0F172A - Slate 900) agar elegan & kontras dengan biru muda
                    // Kalau mau biru, ganti jadi: bg-blue-600 hover:bg-blue-700
                    className="w-full bg-[#0F172A] text-white py-5 rounded-3xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-blue-900/10 hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                     {isLoading ? (
                         <Loader2 className="animate-spin w-6 h-6" />
                     ) : (
                        currentIndex === SLIDES.length - 1 ? "Mulai Sekarang" : "Lanjut"
                     )}
                </motion.button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;