// routes/user.routes.js
import express from "express";

// imports de módulos para validaciones
import { verifyToken } from "../utils/middlewares/verifyToken.js";

// Módulos controladores importados
import { SingIn } from "../controllers/signin.js";
import { SingUp } from "../controllers/singup.js";
import { displayHome } from "../controllers/displayHome.js";
import { getUserById, getUsers, getUsersDesc } from "../controllers/getUsers.js";
import { updateUser } from "../controllers/updateUser.js";
import { deleteUser } from "../controllers/deleteUser.js";
import { getCustomers } from "../controllers/getCustomers.js";
import { createSale } from "../controllers/createSale.js";
import { getSales } from "../controllers/getSales.js";
import { searchCustomer } from "../controllers/searchCustomer.js";
import { getSalesReport } from "../controllers/getSalesReport.js";

// creación del enrutador 
const router = express.Router();

// Routes
router.get("/", displayHome);
router.post("/signin", SingIn);
router.post("/signup", SingUp);
router.get("/users", verifyToken, getUsers);
router.get("/users/:id", verifyToken, getUserById);
router.put("/users/:id", verifyToken, updateUser);
router.delete('/users/:id', verifyToken, deleteUser);
router.get("/customers", getCustomers);
router.get("/customers/search", searchCustomer);
router.post("/sales", createSale);
router.get("/sales/report", getSalesReport);
router.get("/sales", getSales);

export default router;
