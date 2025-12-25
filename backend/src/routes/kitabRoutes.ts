import express from 'express';
import { upload } from '../middleware/upload';
import { createKitab, getAllKitabs, getKitabById, updateKitab, deleteKitab } from '../controllers/kitabController';

const router = express.Router();

router.get('/', getAllKitabs);
router.get('/:id', getKitabById);
router.post('/', upload.single('file'), createKitab);
router.put('/:id', upload.single('file'), updateKitab);
router.delete('/:id', deleteKitab);

export default router;
