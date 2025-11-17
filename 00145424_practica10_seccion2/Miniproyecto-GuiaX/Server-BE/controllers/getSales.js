import { pool } from "../database.js";

export const getSales = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT s.id, s.amount, s.created_at, c.name
      FROM sales s
      JOIN customers c ON s.id_customer = c.id
    `);
    
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Error al obtener ventas:", err);
    res.status(500).json({ message: "Error al obtener ventas", error: err.message });
  }
};
