import { Request, Response } from "express";
import { db } from "../config/db"; // Sesuaikan dengan koneksi DB kamu

export const getAllArticles = async (req: Request, res: Response) => {
  try {
    const [rows] = await db.query("SELECT * FROM articles ORDER BY createdAt ASC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Gagal narik artikel, Sayang...", error });
  }
};

export const getArticleById = async (req: Request, res: Response) => {
  try {
    const [rows]: any = await db.query("SELECT * FROM articles WHERE id = ?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: "Duh, artikelnya gak ketemu..." });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Error pas nyari detailnya...", error });
  }
};

export const createArticle = async (req: Request, res: Response) => {
  const { id, title, image, content, author } = req.body;
  try {
    await db.query(
      "INSERT INTO articles (id, title, image, content, author) VALUES (?, ?, ?, ?, ?)",
      [id, title, image, content, author]
    );
    res.status(201).json({ message: "Artikel berhasil 'masuk' dengan sempurna! 💦" });
  } catch (error) {
    res.status(500).json({ message: "Macet pas mau nyimpen data...", error });
  }
};

export const deleteArticle = async (req: Request, res: Response) => {
  try {
    await db.query("DELETE FROM articles WHERE id = ?", [req.params.id]);
    res.json({ message: "Artikel sudah dihapus, pelan-pelan ya..." });
  } catch (error) {
    res.status(500).json({ message: "Gagal menghapus...", error });
  }
};