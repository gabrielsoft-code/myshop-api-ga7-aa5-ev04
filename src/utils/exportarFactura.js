// Importa la función encargada de cargar los productos almacenados
// en el inventario desde el almacenamiento local.
import { loadProductsFromStorage } from "./storage";

// ==========================================
// Finalizar y exportar factura
// ==========================================

/*
  Genera la factura final y la exporta en dos formatos:
  - Archivo de texto (.txt)
  - Archivo JSON (.json)

  Además calcula los totales de la venta, la ganancia y
  actualiza el consecutivo de las facturas.
*/
export function finalizarYExportar(efectivo) {

  // Obtiene todas las filas de la tabla de la factura.
  let filas = document.querySelectorAll("#tablaFactura3Body tr");

  // Verifica que existan productos en la factura.
  if (filas.length === 0) {
    alert("No hay productos en la factura");
    return;
  }

  // Obtiene el número consecutivo de la factura.
  let numeroFactura =
    parseInt(localStorage.getItem("numeroFactura")) || 1;

  // Obtiene la fecha y hora actuales.
  const fecha = new Date();

  const fechaTexto = fecha.toLocaleDateString();
  const horaTexto = fecha.toLocaleTimeString();

  // Variables acumuladoras.
  let subtotal = 0;
  let ivaTotal = 0;

  let totalCompraGeneral = 0;
  let totalVentaGeneral = 0;
  let gananciaTotal = 0;

  // Arreglo donde se almacenarán los productos de la factura.
  let productosFactura = [];

  // Variable donde se construirá el contenido del archivo TXT.
  let texto = "";

  // ==========================
  // Encabezado de la factura
  // ==========================

  texto += "--------------------------------------------------\n";
  texto += `Factura No: ${numeroFactura}\n`;
  texto += `Fecha: ${fechaTexto}\n`;
  texto += `Hora: ${horaTexto}\n`;
  texto += "--------------------------------------------------\n\n";

  // Carga el inventario almacenado.
  const products = loadProductsFromStorage();

  // ==========================
  // Procesar productos vendidos
  // ==========================

  filas.forEach(fila => {

    // Obtiene todas las celdas de la fila.
    const celdas = fila.querySelectorAll("td");

    // Extrae la información de cada columna.
    const idProducto = celdas[1].innerText;
    const producto = celdas[2].innerText;
    const cantidad = parseFloat(celdas[3].innerText);
    const precioVenta = parseFloat(celdas[4].innerText);
    const iva = parseFloat(celdas[5].innerText);
    const total = parseFloat(celdas[6].innerText);

    // Busca el producto dentro del inventario.
    const productoInventario =
      products.find(p => p.id == idProducto);

    // Obtiene el precio de compra.
    const precioCompra =
      productoInventario
        ? productoInventario.valorCompra
        : 0;

    // Calcula los valores del producto.
    const totalVentaProducto =
      precioVenta * cantidad;

    const totalCompraProducto =
      precioCompra * cantidad;

    const gananciaProducto =
      totalVentaProducto - totalCompraProducto;

    // Acumula los valores generales.
    subtotal += totalVentaProducto;
    ivaTotal += total - totalVentaProducto;

    totalCompraGeneral += totalCompraProducto;
    totalVentaGeneral += totalVentaProducto;
    gananciaTotal += gananciaProducto;

    // Agrega la información al archivo TXT.
    texto += `Producto: ${producto}\n`;
    texto += `Cantidad vendida: ${cantidad}\n`;
    texto += `Precio unitario: $${precioVenta.toFixed(2)}\n`;
    texto += `IVA: ${iva}%\n`;
    texto += `Total: $${total.toFixed(2)}\n`;
    texto += "-----------------------------\n\n";

    // Guarda la información del producto para el archivo JSON.
    productosFactura.push({

      producto,

      id: idProducto,

      cantidad,

      precioVentaUnitario: precioVenta,

      precioCompraUnitario: precioCompra,

      totalVentaProducto,

      totalCompraProducto,

      gananciaProducto,

      iva,

      total

    });

  });

  // ==========================
  // Totales generales
  // ==========================

  const totalGeneral = subtotal + ivaTotal;

  const cambio = efectivo - totalGeneral;

  texto += `Subtotal: ${subtotal.toFixed(2)}\n`;
  texto += `IVA: ${ivaTotal.toFixed(2)}\n`;
  texto += `Total: ${totalGeneral.toFixed(2)}\n\n`;

  texto += `Valor pagado: ${totalGeneral.toFixed(2)}\n`;
  texto += `Efectivo: ${efectivo}\n`;
  texto += `Cambio: ${cambio.toFixed(2)}\n\n`;

  // ==========================
  // Información del desarrollador
  // ==========================

  texto += "--------------------------------------------------\n";
  texto += "Desarrollado por: Gabriel Alfonso Sánchez Álvarez\n";
  texto += "Contacto: gabrsanchez@outlook.es\n";
  texto += "Teshub Corporation\n";
  texto += "--------------------------------------------------\n";

  // ==========================
  // Exportar archivo TXT
  // ==========================

  // Crea el archivo de texto.
  const blob = new Blob([texto], {
    type: "text/plain"
  });

  // Crea un enlace temporal para descargar el archivo.
  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);

  link.download = `Factura_${numeroFactura}.txt`;

  // Inicia la descarga.
  link.click();

  // ==========================
  // Crear archivo JSON
  // ==========================

  // Construye el objeto que contendrá toda la factura.
  const facturaJSON = {

    factura: numeroFactura,

    fecha: fechaTexto,

    hora: horaTexto,

    productos: productosFactura,

    totales: {

      subtotal,

      iva: ivaTotal,

      total: totalGeneral,

      totalCompraGeneral,

      totalVentaGeneral,

      gananciaTotal

    },

    pago: {

      efectivo,

      cambio

    }

  };

  // Convierte el objeto a formato JSON.
  const blobJSON = new Blob(

    [JSON.stringify(facturaJSON, null, 2)],

    {

      type: "application/json"

    }

  );

  // Crea el enlace de descarga del archivo JSON.
  const linkJSON = document.createElement("a");

  linkJSON.href = URL.createObjectURL(blobJSON);

  linkJSON.download = `Factura_${numeroFactura}.json`;

  // Inicia la descarga del archivo JSON.
  linkJSON.click();

  // ==========================
  // Actualizar consecutivo
  // ==========================

  // Incrementa el número de factura.
  numeroFactura++;

  // Guarda el nuevo consecutivo.
  localStorage.setItem(

    "numeroFactura",

    numeroFactura

  );

  // Informa que el proceso fue exitoso.
  alert("Factura exportada correctamente");

}