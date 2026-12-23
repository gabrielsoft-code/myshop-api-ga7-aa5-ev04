
import {
    obtenerProductos,
    guardarProductos
} from "../services/productosService.js";

// Consultar todos los productos
export const listarProductos = (req, res) => {
    try {
        const productos = obtenerProductos();

        res.status(200).json({
            mensaje: "Productos consultados correctamente",
            datos: productos
        });
    } catch (error) {
        res.status(500).json({
            mensaje: "Error al consultar los productos",
            error: error.message
        });
    }
};

// Registrar un producto
export const registrarProducto = (req, res) => {
    try {
        const {
            id,
            nombre,
            descripcion,
            cantidad,
            valorVenta,
            valorCompra,
            impuesto
        } = req.body;

        // Validar campos obligatorios
        if (
            !nombre ||
            cantidad === undefined ||
            valorVenta === undefined ||
            valorCompra === undefined ||
            impuesto === undefined
        ) {
            return res.status(400).json({
                mensaje: "Todos los campos obligatorios deben estar completos"
            });
        }

        const productos = obtenerProductos();

        // Verificar si el producto ya existe
        const existe = productos.some(
            producto =>
                producto.nombre.toLowerCase() === nombre.trim().toLowerCase()
        );

        if (existe) {
            return res.status(409).json({
                mensaje: "El producto ya existe en el inventario"
            });
        }

        const nuevoProducto = {
            id: id || Date.now().toString(),
            nombre: nombre.trim(),
            descripcion: descripcion || "",
            cantidad: Number(cantidad),
            valorVenta: Number(valorVenta),
            valorCompra: Number(valorCompra),
            impuesto: Number(impuesto)
        };

        productos.push(nuevoProducto);
        guardarProductos(productos);

        res.status(201).json({
            mensaje: "Producto registrado correctamente",
            datos: nuevoProducto
        });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al registrar el producto",
            error: error.message
        });
    }
};

// Editar un producto
export const actualizarProducto = (req, res) => {
    try {
        const { id } = req.params;
        const productos = obtenerProductos();

        const indice = productos.findIndex(
            producto => String(producto.id) === String(id)
        );

        if (indice === -1) {
            return res.status(404).json({
                mensaje: "Producto no encontrado"
            });
        }

        const datosActualizados = req.body;

        productos[indice] = {
            ...productos[indice],
            ...datosActualizados,
            id: productos[indice].id
        };

        guardarProductos(productos);

        res.status(200).json({
            mensaje: "Producto actualizado correctamente",
            datos: productos[indice]
        });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al actualizar el producto",
            error: error.message
        });
    }
};

// Eliminar un producto
export const eliminarProducto = (req, res) => {
    try {
        const { id } = req.params;
        const productos = obtenerProductos();

        const nuevosProductos = productos.filter(
            producto => String(producto.id) !== String(id)
        );

        if (nuevosProductos.length === productos.length) {
            return res.status(404).json({
                mensaje: "Producto no encontrado"
            });
        }

        guardarProductos(nuevosProductos);

        res.status(200).json({
            mensaje: "Producto eliminado correctamente"
        });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al eliminar el producto",
            error: error.message
        });
    }
};
