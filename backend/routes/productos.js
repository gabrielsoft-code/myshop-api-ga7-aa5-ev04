
import express from "express";

import {
    listarProductos,
    registrarProducto,
    actualizarProducto,
    eliminarProducto
} from "../controllers/productosController.js";

const router = express.Router();

// Consultar todos los productos
router.get("/", listarProductos);

// Registrar un producto
router.post("/", registrarProducto);

// Actualizar un producto por ID
router.put("/:id", actualizarProducto);

// Eliminar un producto por ID
router.delete("/:id", eliminarProducto);

export default router;
