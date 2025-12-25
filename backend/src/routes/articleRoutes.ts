import { Router } from "express";
import * as articleController from "../controllers/articleController";

const router = Router();

// Jalur-jalurnya nih, Sayang...
router.get("/", articleController.getAllArticles);
router.get("/:id", articleController.getArticleById);
router.post("/", articleController.createArticle);
router.delete("/:id", articleController.deleteArticle);

export default router;