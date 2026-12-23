// Importa el hook useState de React para manejar los estados del componente.
import { useState } from "react";

// Importación de los componentes que conforman el módulo de facturación.
import BuscarProducto from "./BuscarProducto";
import TablaFactura from "./TablaFactura";
import ResumenFactura from "./ResumenFactura";
import ExportarFactura from "./ExportarFactura";

// Componente que representa el modal de creación de una nueva factura.
function FacturaModal({ cerrarFactura }) {

  // Estado que almacena los productos agregados a la factura.
  const [productosFactura, setProductosFactura] = useState([]);

  // Estado que almacena el valor del efectivo entregado por el cliente.
  const [efectivo, setEfectivo] = useState(0);

  /*
    Calcula el subtotal de la factura recorriendo todos los productos.
    Para cada producto multiplica el valor de venta por la cantidad.
  */
  const subtotal = productosFactura.reduce((acumulado, producto) => {
    return acumulado + producto.valorVenta * producto.cantidad;
  }, 0);

  // Calcula el total de la factura.
  // Actualmente el total es igual al subtotal porque no se aplican descuentos ni impuestos adicionales.
  const total = subtotal;

  // Calcula el cambio que debe devolverse al cliente.
  const cambio = efectivo - total;

  /*
    Función que reinicia la factura.
    Elimina todos los productos y restablece el efectivo ingresado.
  */
  function reiniciarFactura() {
    setProductosFactura([]);
    setEfectivo(0);
  }

  return (
    <div className="modal">

      <div className="modal-content">

        {/* Botón para cerrar el modal de facturación */}
        <span
          className="close"
          onClick={cerrarFactura}
        >
          ✖
        </span>

        {/* Título del formulario */}
        <h2>Nueva Factura</h2>

        {/*
          Componente encargado de buscar productos y agregarlos
          a la lista de productos de la factura.
        */}
        <BuscarProducto
          productosFactura={productosFactura}
          setProductosFactura={setProductosFactura}
        />

        {/*
          Componente que muestra la tabla con los productos
          seleccionados para la factura.
        */}
        <TablaFactura
          productosFactura={productosFactura}
        />

        {/*
          Componente que muestra el resumen de la factura,
          incluyendo el ingreso del efectivo recibido.
        */}
        <ResumenFactura
          productosFactura={productosFactura}
          efectivo={efectivo}
          setEfectivo={setEfectivo}
        />

        {/*
          Componente encargado de exportar o finalizar la factura.
          Recibe todos los datos necesarios para generar el comprobante.
        */}
        <ExportarFactura
          productosFactura={productosFactura}
          subtotal={subtotal}
          total={total}
          efectivo={efectivo}
          cambio={cambio}
          reiniciarFactura={reiniciarFactura}
        />

      </div>

    </div>
  );
}

// Exporta el componente para poder utilizarlo en otros archivos.
export default FacturaModal;