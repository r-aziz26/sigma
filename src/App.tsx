import React, { lazy, useEffect, Suspense } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import ProtectedRoute from "./components/ProtectedRoute";
import { AnimatePresence } from "framer-motion";
import ScreenProtection from "./components/ScreenProtection";

// ... (Helper Lazy Load) ...
const lazyLoad = (importPromise: Promise<any>) => lazy(() => importPromise);

// ---------------------------------------------------------------------
// 📦 LAZY LOADING COMPONENTS
// ---------------------------------------------------------------------
const Layout = lazyLoad(import("./components/Layout"));
const Login = lazyLoad(import("./pages/Login"));
const Onboarding = lazyLoad(import("./pages/Onboarding"));
const Home = lazyLoad(import("./pages/Home"));

// Students & Teachers
const Students = lazyLoad(import("./pages/Students"));
const Teachers = lazyLoad(import("./pages/Teachers"));
const StudentDetail = lazyLoad(import("./pages/StudentDetail"));
const TeacherDetail = lazyLoad(import("./pages/TeacherDetail"));
const StudentForm = lazyLoad(import("./components/Student/StudentForm"));
const TeacherForm = lazyLoad(import("./components/Teacher/TeacherForm"));

// 👇 Articles (Management & Content) // Halaman List/Manage
const ArticlePage = lazyLoad(import("./pages/Artikel/ArticlePage")); // Halaman Detail (Hero)

// Team Pages
const TeamPage = lazyLoad(import("./pages/TeamPage"));
const TeamMemberDetail = lazyLoad(import("./pages/TeamMemberDetail"));

// Tools & Calculators
const HitungPage = lazyLoad(import("./pages/HitungPage"));
const DigitalFalak = lazyLoad(import("./pages/DigitalFalak"));
const KalkulatorZakat = lazyLoad(import("./pages/Zakat"));
const KalkulatorWaris = lazyLoad(import("./pages/Waris"));

// Others
const Istigosah = lazyLoad(import("./pages/Kitab/Istigosah"));
const PdfViewer = lazyLoad(import("./pages/Kitab/PdfViewer"));
const CalendarPage = lazyLoad(import("./pages/CalendarPage")); 
const StorePage = lazyLoad(import("./pages/Store/StorePage"));
const CartPage = lazyLoad(import("./pages/Store/CartPage"));
const ProductDetail = lazyLoad(import("./pages/Store/ProductDetail"));
const FullGallery = lazyLoad(import("./pages/FullGallery"));

// ---------------------------------------------------------------------
// ⬆️ SCROLL TO TOP COMPONENT
// ---------------------------------------------------------------------
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const SimpleLoader = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-green-500"></div>
  </div>
);

// ---------------------------------------------------------------------
// 🔄 APP ROUTES & LOGIC
// ---------------------------------------------------------------------
const AppRoutes: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  const hasSeenOnboarding = localStorage.getItem("hasSeenOnboarding") === "true";

  if (!user) {
    return (
      <Suspense fallback={<SimpleLoader />}>
        <Routes>
          <Route path="/onboarding" element={hasSeenOnboarding ? <Navigate to="/login" replace /> : <Onboarding />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to={hasSeenOnboarding ? "/login" : "/onboarding"} replace />} />
        </Routes>
      </Suspense>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<SimpleLoader />}>
        <Routes location={location} key={location.pathname}>
            <Route path="/login" element={<Navigate to="/" replace />} />
            <Route path="/onboarding" element={<Navigate to="/" replace />} />

            {/* -----------------------------------------------------------
                🔥 MODE IMMERSIVE (LUAR LAYOUT)
                Supaya Hero Image bisa Full Screen tanpa terhalang Sidebar/Navbar
            ----------------------------------------------------------- */}
            <Route path="/students/:id" element={<StudentDetail />} />
            <Route path="/articles/:id" element={<ArticlePage />} /> 

            {/* -----------------------------------------------------------
                🏠 MODE DASHBOARD (DALAM LAYOUT)
            ----------------------------------------------------------- */}
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />

              {/* FEATURES: STUDENTS */}
              <Route path="students" element={<Students />} />
              <Route path="students/add" element={<ProtectedRoute adminOnly><StudentForm /></ProtectedRoute>} />
              <Route path="students/edit/:id" element={<ProtectedRoute adminOnly><StudentForm isEdit /></ProtectedRoute>} />

              {/* FEATURES: TEACHERS */}
              <Route path="teachers" element={<Teachers />} />
              <Route path="teachers/:id" element={<TeacherDetail />} />
              <Route path="teachers/add" element={<ProtectedRoute adminOnly><TeacherForm /></ProtectedRoute>} />
              <Route path="teachers/edit/:id" element={<ProtectedRoute adminOnly><TeacherForm isEdit /></ProtectedRoute>} />

              {/* 🔥 NEW: ARTICLES MANAGEMENT */}

              {/* TEAM, TOOLS, STORE & OTHERS */}
              <Route path="team" element={<TeamPage />} />
              <Route path="team/:id" element={<TeamMemberDetail />} />
              <Route path="calendar" element={<CalendarPage />} />
              <Route path="tools" element={<HitungPage />} />
              <Route path="falak" element={<DigitalFalak />} />
              <Route path="zakat" element={<KalkulatorZakat />} />
              <Route path="waris" element={<KalkulatorWaris />} />
              <Route path="istigosah" element={<Istigosah />} />
              <Route path="pdf-viewer" element={<PdfViewer />} />
              <Route path="store" element={<StorePage />} />
              <Route path="store/:id" element={<ProductDetail />} />
              <Route path="cart" element={<CartPage />} />
              <Route path="koleksi-lengkap" element={<FullGallery />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <ScreenProtection /> 
          <ScrollToTop /> 
          <AppRoutes />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;