import { pool } from "../database.js";

export const createSale = async (req, res) => {
  const { amount, id_customer } = req.body;

  try {
    // Validar que los campos requeridos estén presentes
    if (!amount || !id_customer) {
      return res.status(400).json({ message: "amount y id_customer son requeridos" });
    }

    // Verificar que el cliente existe
    const customerCheck = await pool.query(
      "SELECT id FROM customers WHERE id = $1",
      [id_customer]
    );

    if (customerCheck.rows.length === 0) {
      return res.status(404).json({ message: "Cliente no encontrado" });
    }

    // Insertar la venta
    const result = await pool.query(
      "INSERT INTO sales (amount, created_at, id_customer) VALUES ($1, NOW(), $2) RETURNING *",
      [amount, id_customer]
    );

    res.status(201).json({
      message: "Venta registrada exitosamente",
      sale: result.rows[0]
    });
  } catch (err) {
    console.error("Error al crear venta:", err);
    res.status(500).json({ message: "Error al registrar la venta", error: err.message });
  }
};
