// ==========================================
// Agregar un producto a la factura
// ==========================================

export function agregarProductoAFactura(
  facturaActual,
  producto,
  cantidad
) {

  const nuevoProducto = {
    id: producto.id,
    nombre: producto.nombre,
    precio: producto.valorVenta,
    iva: producto.impuesto || 0,
    cantidad
  };

  return [...facturaActual, nuevoProducto];

}

// ==========================================
// Eliminar un producto de la factura
// ==========================================

export function eliminarProductoFactura(
  facturaActual,
  indice
) {

  return facturaActual.filter((_, i) => i !== indice);

}

// ==========================================
// Calcular subtotal y total
// ==========================================

export function calcularTotales(facturaActual) {

  let subtotal = 0;
  let total = 0;

  facturaActual.forEach((producto) => {

    subtotal += producto.cantidad * producto.precio;

    total +=
      producto.cantidad *
      producto.precio *
      (1 + producto.iva / 100);

  });

  return {
    subtotal,
    total
  };

}

// ==========================================
// Calcular cambio
// ==========================================

export function calcularCambio(
  efectivo,
  total
) {

  if (efectivo < total) {
    return 0;
  }

  return efectivo - total;

}

// ==========================================
// Reiniciar factura
// ==========================================

export function limpiarFactura() {

  return {
    productos: [],
    subtotal: 0,
    total: 0,
    efectivo: 0,
    cambio: 0
  };

}

// ==========================================
// Crear mensaje del sistema
// ==========================================

export function crearMensajeEstado(texto) {

  return {
    mensaje: texto,
    visible: true
  };

}