// Importa el hook useState para manejar el estado del componente.
import { useState } from "react";

// Importa la función encargada de buscar productos en el inventario.
import { buscarProductos } from "../services/inventarioService";

// Componente que permite buscar productos y agregarlos a la factura.
function BuscarProducto({
  productosFactura,
  setProductosFactura
}) {

  // ==========================
  // Estados del componente
  // ==========================

  // Almacena el texto ingresado en el buscador.
  const [texto, setTexto] = useState("");

  // Almacena la cantidad que el usuario desea vender.
  const [cantidad, setCantidad] = useState(1);

  // Almacena los productos encontrados durante la búsqueda.
  const [resultados, setResultados] = useState([]);

  // ==========================================
  // Buscar productos
  // ==========================================

  /*
    Busca productos por nombre o identificador.
    Si el campo está vacío, limpia los resultados.
  */
  function handleBuscar(valor) {

    // Actualiza el texto del buscador.
    setTexto(valor);

    // Si no se escribe ningún valor, elimina los resultados.
    if (valor.trim() === "") {
      setResultados([]);
      return;
    }

    // Obtiene los productos que coinciden con la búsqueda.
    const encontrados = buscarProductos(valor);

    // Actualiza la lista de resultados.
    setResultados(encontrados);

  }

  // ==========================================
  // Agregar producto a la factura
  // ==========================================

  /*
    Agrega un producto a la factura verificando:
    - Que la cantidad sea válida.
    - Que exista suficiente inventario.
    - Que no se exceda el stock disponible.
  */
  function agregarProducto(producto) {

    // Valida que la cantidad sea mayor que cero.
    if (cantidad <= 0) {
      alert("Ingrese una cantidad válida.");
      return;
    }

    // Verifica que existan suficientes unidades disponibles.
    if (cantidad > producto.cantidad) {
      alert(
        `Solo hay ${producto.cantidad} unidades disponibles en inventario.`
      );
      return;
    }

    // Busca si el producto ya fue agregado anteriormente.
    const existe = productosFactura.find(
      (p) => p.id === producto.id
    );

    if (existe) {

      // Calcula la nueva cantidad total del producto en la factura.
      const nuevaCantidad = existe.cantidad + cantidad;

      // Verifica que no se exceda el inventario disponible.
      if (nuevaCantidad > producto.cantidad) {
        alert(
          `No hay suficientes existencias. Solo hay ${producto.cantidad} unidades disponibles.`
        );
        return;
      }

      // Actualiza la cantidad del producto ya existente.
      const nuevaFactura = productosFactura.map((p) =>

        p.id === producto.id
          ? {
              ...p,
              cantidad: nuevaCantidad
            }
          : p

      );

      // Guarda la factura actualizada.
      setProductosFactura(nuevaFactura);

    } else {

      // Si el producto no existe en la factura,
      // lo agrega con la cantidad seleccionada.
      setProductosFactura([
        ...productosFactura,
        {
          ...producto,
          cantidad
        }
      ]);

    }

    // ==========================
    // Reiniciar controles
    // ==========================

    // Restablece la cantidad por defecto.
    setCantidad(1);

    // Limpia el buscador.
    setTexto("");

    // Limpia los resultados encontrados.
    setResultados([]);

  }

  return (

    <div className="seccion">

      {/* Etiqueta del buscador */}
      <label htmlFor="nombreProductoFactura">
        Buscar producto
      </label>

      {/* Instrucciones para el usuario */}
      <p className="info-message">
        Busca por nombre o ID, indica la cantidad y haz clic en el
        botón Agregar.
      </p>

      {/* Campo para buscar productos */}
      <input
        id="nombreProductoFactura"
        type="text"
        placeholder="Ingrese ID o nombre"
        value={texto}
        onChange={(e) => handleBuscar(e.target.value)}
      />

      <br />
      <br />

      {/* Campo para ingresar la cantidad a vender */}
      <label htmlFor="cantidadFactura">
        Cantidad a vender
      </label>

      <input
        id="cantidadFactura"
        type="number"
        min="1"
        value={cantidad}
        onChange={(e) =>
          setCantidad(Number(e.target.value))
        }
      />

      {/* Contenedor de resultados de búsqueda */}
      <div id="resultadoBusquedaFactura1">

        {/* Si no hay resultados, muestra un mensaje */}
        {resultados.length === 0 ? (

          texto !== "" && (
            <p>No se encontraron productos.</p>
          )

        ) : (

          // Recorre los productos encontrados y crea una tarjeta para cada uno.
          resultados.map((producto) => (

            <div
              key={producto.id}
              className="product-card"
              style={{
                marginTop: "15px",
                border: "1px solid #ccc",
                padding: "10px",
                borderRadius: "5px"
              }}
            >

              {/* Nombre del producto */}
              <strong>{producto.nombre}</strong>

              <br />

              {/* Identificador */}
              ID: {producto.id}

              <br />

              {/* Precio de venta */}
              Precio: ${producto.valorVenta}

              <br />

              {/* Cantidad disponible en inventario */}
              Existencias: {producto.cantidad}

              <br />
              <br />

              {/* Botón para agregar el producto a la factura */}
              <button
                className="btn btn-primary"
                onClick={() => agregarProducto(producto)}
              >
                Agregar
              </button>

            </div>

          ))

        )}

      </div>

    </div>

  );

}

// Exporta el componente para ser utilizado en el módulo de facturación.
export default BuscarProducto;