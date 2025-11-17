import { pool } from "../database.js";

export const searchCustomer = async (req, res) => {
  try {
    const { code } = req.query;
    
    if (!code) {
      return res.status(400).json({ message: "El parámetro 'code' es requerido" });
    }

    const result = await pool.query(
      "SELECT * FROM customers WHERE code = $1",
      [code]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Cliente no encontrado" });
    }

    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error("Error al buscar cliente:", err);
    res.status(500).json({ message: "Error al buscar cliente", error: err.message });
  }
};
