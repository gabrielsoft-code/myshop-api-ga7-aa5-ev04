
import express from "express";
import cors from "cors";

import productosRoutes from "./routes/productos.js";

const app = express();

// Configuración de middlewares
app.use(cors());
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
    res.json({
        mensaje: "API de MyShop funcionando correctamente",
        estado: "Activo"
    });
});

// Rutas del módulo de productos
app.use("/api/productos", productosRoutes);

// Puerto del servidor
const PORT = 3000;

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor MyShop ejecutándose en http://localhost:${PORT}`);
    console.log("Módulo de productos conectado correctamente");
});


