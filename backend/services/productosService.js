
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const archivoProductos = path.join(
    __dirname,
    "../data/productos.json"
);

// Consultar todos los productos
export const obtenerProductos = () => {
    const datos = fs.readFileSync(archivoProductos, "utf-8");
    return JSON.parse(datos);
};

// Guardar productos
export const guardarProductos = (productos) => {
    fs.writeFileSync(
        archivoProductos,
        JSON.stringify(productos, null, 2),
        "utf-8"
    );
};
