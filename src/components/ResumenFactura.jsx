// Importa el hook useState para manejar el estado del componente.
import { useState } from "react";

// Componente encargado de mostrar el resumen de la factura,
// incluyendo subtotal, IVA, total y cálculo del cambio.
function ResumenFactura({ productosFactura }) {

  // ==========================
  // Estado del componente
  // ==========================

  // Almacena el valor del efectivo recibido por parte del cliente.
  const [efectivo, setEfectivo] = useState("");

  // ==========================
  // Calcular subtotal
  // ==========================

  /*
    Calcula el subtotal sumando el valor de venta
    multiplicado por la cantidad de cada producto.
  */
  const subtotal = productosFactura.reduce((acumulado, producto) => {
    return acumulado + (producto.valorVenta * producto.cantidad);
  }, 0);

  // ==========================
  // Calcular IVA
  // ==========================

  /*
    Calcula el valor total del IVA de todos los productos
    incluidos en la factura.
  */
  const iva = productosFactura.reduce((acumulado, producto) => {
    return (
      acumulado +
      ((producto.valorVenta * producto.cantidad) * producto.impuesto) / 100
    );
  }, 0);

  // ==========================
  // Calcular total
  // ==========================

  // El total corresponde al subtotal más el IVA.
  const total = subtotal + iva;

  // ==========================
  // Calcular cambio
  // ==========================

  // Calcula el cambio que debe entregarse al cliente.
  const cambio = Number(efectivo) - total;

  return (
    <>

      {/* Resumen de valores de la factura */}
      <div className="cuadroResumen">

        <h3>Resumen de la sesión</h3>

        <p>
          <strong>Subtotal:</strong> ${subtotal.toFixed(2)}
        </p>

        <p>
          <strong>IVA:</strong> ${iva.toFixed(2)}
        </p>

        <p>
          <strong>Total:</strong> ${total.toFixed(2)}
        </p>

      </div>

      {/* Sección para ingresar el efectivo recibido */}
      <div className="seccion">

        <label htmlFor="efectivoRecibido">
          Efectivo recibido
        </label>

        <input
          type="number"
          id="efectivoRecibido"
          inputMode="decimal"
          value={efectivo}
          onChange={(e) => setEfectivo(e.target.value)}
        />

        {/* Muestra el cambio calculado */}
        <p>
          Cambio:
          <strong>
            {" "}
            $
            {cambio >= 0
              ? cambio.toFixed(2)
              : "0.00"}
          </strong>
        </p>

      </div>

    </>
  );
}

// Exporta el componente para ser utilizado en el módulo de facturación.
export default ResumenFactura;