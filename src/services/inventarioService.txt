import {
  loadProductsFromStorage,
  saveProductsToStorage
} from "../utils/storage";

// ==========================================
// Obtener todos los productos
// ==========================================

export function obtenerProductos() {
  return loadProductsFromStorage();
}

// ==========================================
// Guardar producto
// ==========================================

export function guardarProducto(nuevoProducto) {

  const productos = loadProductsFromStorage();

  const nombreNuevo = (nuevoProducto.nombre ?? "").trim().toLowerCase();

  const existe = productos.some((p) => {
    const nombreExistente = (p.nombre ?? "").trim().toLowerCase();
    return nombreExistente === nombreNuevo;
  });

  if (existe) {
    return {
      error: "Este producto ya existe en el inventario"
    };
  }

  const nuevoListado = [
    ...productos,
    {
      id: Date.now(),
      ...nuevoProducto
    }
  ];

  saveProductsToStorage(nuevoListado);

  return nuevoListado;
}

// ==========================================
// Limpiar formulario
// ==========================================

export function limpiarFormulario() {
  return {
    nombre: "",
    descripcion: "",
    valorVenta: "",
    valorCompra: "",
    impuesto: "",
    cantidad: ""
  };
}

// ==========================================
// Buscar productos
// ==========================================

export function buscarProductos(texto) {

  const busqueda = (texto ?? "").toLowerCase();

  const productos = loadProductsFromStorage();

  return productos.filter((producto) => {

    const nombre = (producto.nombre ?? "").toLowerCase();

    const descripcion = (producto.descripcion ?? "").toLowerCase();

    const id = String(producto.id ?? "");

    return (
      nombre.includes(busqueda) ||
      descripcion.includes(busqueda) ||
      id.includes(texto)
    );

  });

}

// ==========================================
// Obtener producto por ID
// ==========================================

export function obtenerProducto(id) {

  const productos = loadProductsFromStorage();

  return productos.find(
    producto => producto.id === id
  );

}

// ==========================================
// Actualizar producto
// ==========================================

export function actualizarProducto(productoActualizado) {

  const productos = loadProductsFromStorage();

  const nuevosProductos = productos.map(producto =>
    producto.id === productoActualizado.id
      ? productoActualizado
      : producto
  );

  saveProductsToStorage(nuevosProductos);

  return nuevosProductos;

}

// ==========================================
// Eliminar producto
// ==========================================

export function eliminarProducto(id) {

  const productos = loadProductsFromStorage();

  const nuevosProductos = productos.filter(
    producto => producto.id !== id
  );

  saveProductsToStorage(nuevosProductos);

  return nuevosProductos;

}