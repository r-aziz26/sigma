import { Request, Response } from "express";
import { pool } from "../config/initDB"; // ✅ ambil dari db.ts, bukan initDB
import { Kitab } from "../models/Kitab";
import path from "path";
import fs from "fs";

export const getAllKitabs = async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query<Kitab[]>(
      "SELECT * FROM kitabs ORDER BY createdAt DESC"
    );
    res.json(rows);
  } catch (err) {
    console.error("Error fetching kitabs:", err);
    res.status(500).json({ message: "Gagal mengambil data kitab" });
  }
};

export const getKitabById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query<Kitab[]>(
      "SELECT * FROM kitabs WHERE id = ?",
      [id]
    );
    if (rows.length === 0)
      return res.status(404).json({ message: "Kitab tidak ditemukan" });
    res.json(rows[0]);
  } catch (err) {
    console.error("Error fetching kitab:", err);
    res.status(500).json({ message: "Gagal mengambil kitab" });
  }
};

export const createKitab = async (req: Request, res: Response) => {
  const { title, author, description } = req.body;
  const file = (req as any).file; // ✅ solusi cepat agar TS tahu req.file

  try {
    const fileUrl = file ? `/uploads/${file.filename}` : null;
    const [result] = await pool.query(
      "INSERT INTO kitabs (title, author, description, fileUrl, createdAt) VALUES (?, ?, ?, ?, NOW())",
      [title, author, description, fileUrl]
    );
    res
      .status(201)
      .json({ message: "Kitab berhasil ditambahkan", id: (result as any).insertId });
  } catch (err) {
    console.error("Error creating kitab:", err);
    res.status(500).json({ message: "Gagal menambah kitab" });
  }
};

export const updateKitab = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, author, description } = req.body;
  const file = (req as any).file; // ✅ pakai as any

  try {
    const [rows] = await pool.query<Kitab[]>(
      "SELECT * FROM kitabs WHERE id = ?",
      [id]
    );
    if (rows.length === 0)
      return res.status(404).json({ message: "Kitab tidak ditemukan" });

    const oldFile = rows[0].fileUrl
      ? path.join(__dirname, "../../public", rows[0].fileUrl)
      : null;

    let fileUrl = rows[0].fileUrl;
    if (file) {
      fileUrl = `/uploads/${file.filename}`;
      if (oldFile && fs.existsSync(oldFile)) fs.unlinkSync(oldFile);
    }

    await pool.query(
      "UPDATE kitabs SET title = ?, author = ?, description = ?, fileUrl = ? WHERE id = ?",
      [title, author, description, fileUrl, id]
    );

    res.json({ message: "Kitab berhasil diperbarui" });
  } catch (err) {
    console.error("Error updating kitab:", err);
    res.status(500).json({ message: "Gagal memperbarui kitab" });
  }
};

export const deleteKitab = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query<Kitab[]>(
      "SELECT * FROM kitabs WHERE id = ?",
      [id]
    );
    if (rows.length === 0)
      return res.status(404).json({ message: "Kitab tidak ditemukan" });

    const filePath = rows[0].fileUrl
      ? path.join(__dirname, "../../public", rows[0].fileUrl)
      : null;
    if (filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await pool.query("DELETE FROM kitabs WHERE id = ?", [id]);
    res.json({ message: "Kitab berhasil dihapus" });
  } catch (err) {
    console.error("Error deleting kitab:", err);
    res.status(500).json({ message: "Gagal menghapus kitab" });
  }
};
