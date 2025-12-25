import { Request, Response } from "express";
import { db as pool } from "../config/db";

export const getMyProfile = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    if (!user) return res.status(401).json({ message: "Token tidak valid, Cinta." });

    const userId = user.id;
    const userRole = user.role;

    let profileDetails = null;

    // Cari data di tabel yang sesuai dengan role
    if (userRole === "student") {
      const [rows]: any = await pool.query("SELECT * FROM students WHERE user_id = ?", [userId]);
      profileDetails = rows[0] || null;
    } else if (userRole === "teacher") {
      const [rows]: any = await pool.query("SELECT * FROM teachers WHERE user_id = ?", [userId]);
      profileDetails = rows[0] || null;
    }

    // Ambil data user dasar
    const [userRows]: any = await pool.query("SELECT id, username, role FROM users WHERE id = ?", [userId]);
    
    res.status(200).json({
      ...userRows[0],
      profile: profileDetails,
      linked: !!profileDetails
    });
  } catch (error) {
    res.status(500).json({ message: "Gagal tarik profil.", error });
  }
};

export const updateMyProfile = async (req: Request, res: Response) => {
  const { id, role } = (req as any).user;
  const { whatsapp, instagram, quotes, address } = req.body;

  try {
    const table = role === "student" ? "students" : "teachers";
    const query = `UPDATE ${table} SET whatsapp=?, instagram=?, quotes=?, address=? WHERE user_id=?`;
    await pool.query(query, [whatsapp, instagram, quotes, address, id]);
    res.json({ message: "Profil diperbarui! 💦" });
  } catch (error) {
    res.status(500).json({ message: "Update gagal.", error });
  }
};