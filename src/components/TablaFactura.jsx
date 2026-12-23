// Componente encargado de mostrar la tabla con los productos
// agregados a la factura.
function TablaFactura({ productosFactura }) {

  return (
    <div className="seccion">

      {/* Título de la sección */}
      <h3>Productos agregados</h3>

      {/* Mensaje informativo para el usuario */}
      <p className="info-message">
        Mantén presionado un producto y deslízalo hacia la izquierda
        o derecha para eliminarlo de la factura.
      </p>

      {/* Contenedor de la tabla de productos */}
      <div id="resultadoBusquedaFactura3">

        <table>

          {/* Encabezado de la tabla */}
          <thead>
            <tr>
              <th>Item</th>
              <th>ID</th>
              <th>Producto</th>
              <th>Cantidad</th>
              <th>Precio</th>
              <th>IVA</th>
              <th>Total</th>
            </tr>
          </thead>

          {/* Cuerpo de la tabla */}
          <tbody>

            {/*
              Recorre todos los productos agregados a la factura
              y crea una fila para cada uno.
            */}
            {productosFactura.map((producto, index) => (

              <tr key={producto.id}>

                {/* Número consecutivo del producto */}
                <td>{index + 1}</td>

                {/* Identificador del producto */}
                <td>{producto.id}</td>

                {/* Nombre del producto */}
                <td>{producto.nombre}</td>

                {/* Cantidad vendida */}
                <td>{producto.cantidad}</td>

                {/* Precio unitario */}
                <td>{producto.valorVenta}</td>

                {/* Porcentaje de IVA */}
                <td>{producto.impuesto}%</td>

                {/* Valor total del producto */}
                <td>{producto.valorVenta * producto.cantidad}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

// Exporta el componente para ser utilizado en el módulo de facturación.
export default TablaFactura;