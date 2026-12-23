// Componente encargado de exportar la factura en un archivo de texto
// y de reiniciar la información de la factura.
function ExportarFactura({
    productosFactura,
    subtotal,
    total,
    efectivo,
    cambio,
    reiniciarFactura
}) {

    // ==========================================
    // Exportar factura
    // ==========================================

    /*
      Genera un archivo de texto (.txt) con toda la información
      de la factura y lo descarga automáticamente.
    */
    function exportarFactura() {

        // Obtiene la fecha y hora actuales.
        const ahora = new Date();

        const fecha = ahora.toLocaleDateString();

        const hora = ahora.toLocaleTimeString();

        // Genera un número único para la factura.
        const numeroFactura = Date.now();

        // Variable donde se construirá el contenido del archivo.
        let contenido = "";

        // ==========================
        // Encabezado de la factura
        // ==========================

        contenido += "=====================================\n";
        contenido += "           MY SHOP\n";
        contenido += "Sistema de Facturación e Inventario\n";
        contenido += "=====================================\n\n";

        contenido += `Factura No: ${numeroFactura}\n`;
        contenido += `Fecha: ${fecha}\n`;
        contenido += `Hora: ${hora}\n\n`;

        // ==========================
        // Productos vendidos
        // ==========================

        contenido += "PRODUCTOS\n";
        contenido += "-------------------------------------\n\n";

        // Recorre todos los productos incluidos en la factura.
        productosFactura.forEach((producto, index) => {

            contenido += `${index + 1}\n`;
            contenido += `ID: ${producto.id}\n`;
            contenido += `Nombre: ${producto.nombre}\n`;
            contenido += `Cantidad: ${producto.cantidad}\n`;
            contenido += `Precio: $${producto.valorVenta}\n`;
            contenido += `IVA: ${producto.impuesto}%\n`;
            contenido += `Total: $${producto.valorVenta * producto.cantidad}\n\n`;

        });

        // ==========================
        // Resumen de la factura
        // ==========================

        contenido += "-------------------------------------\n";

        contenido += `Subtotal: $${subtotal.toFixed(2)}\n`;
        contenido += `Total: $${total.toFixed(2)}\n`;
        contenido += `Efectivo: $${efectivo.toFixed(2)}\n`;
        contenido += `Cambio: $${cambio.toFixed(2)}\n\n`;

        // ==========================
        // Información final
        // ==========================

        contenido += "Gracias por su compra.\n";
        contenido += "Desarrollado por: Gabriel Alfonso Sánchez Álvarez.\n";
        contenido += "Empresa: Teshub Corporation.\n";

        // Crea un archivo de texto con el contenido de la factura.
        const blob = new Blob([contenido], {
            type: "text/plain"
        });

        // Genera una dirección temporal para descargar el archivo.
        const url = URL.createObjectURL(blob);

        // Crea un enlace temporal para iniciar la descarga.
        const enlace = document.createElement("a");

        enlace.href = url;

        // Define el nombre del archivo descargado.
        enlace.download = `Factura_${numeroFactura}.txt`;

        // Inicia la descarga.
        enlace.click();

        // Libera la memoria utilizada por la URL temporal.
        URL.revokeObjectURL(url);

        // Informa al usuario que la exportación fue exitosa.
        alert("Factura exportada correctamente.");

    }

    return (

        <div className="seccion">

            {/* Botón para limpiar la factura actual */}
            <button
                className="btn btn-danger"
                onClick={reiniciarFactura}
            >
                Reiniciar factura
            </button>

            {/* Botón para generar y descargar la factura */}
            <button
                className="btn principal"
                onClick={exportarFactura}
            >
                Finalizar y exportar
            </button>

        </div>

    );

}

// Exporta el componente para ser utilizado en el módulo de facturación.
export default ExportarFactura;