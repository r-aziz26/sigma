import express from 'express';
import { loginUser } from '../controllers/authController';
// 👇 Import controller profil yang baru kita buat
import { getMyProfile, updateMyProfile } from '../controllers/profileController';
// 👇 Import middleware pelindung (sesuaikan path-nya jika berbeda)
import { requireAuth } from '../middleware/auth';

const router = express.Router();

// --- PUBLIC ROUTES ---
router.post('/login', loginUser);

// --- PROTECTED ROUTES (Harus Login) ---
// Jalur untuk ambil data profil lengkap (User + Student/Teacher)
router.get('/profile/me', requireAuth, getMyProfile);

// Jalur untuk update data mandiri (WA, IG, Alamat, dll)
router.put('/profile/update', requireAuth, updateMyProfile);

export default router;