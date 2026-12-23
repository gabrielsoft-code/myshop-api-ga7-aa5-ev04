// Importa el hook useState para manejar el estado del formulario.
import { useState } from "react";

// Importa la función encargada de guardar los productos en el inventario.
import { guardarProducto } from "../services/inventarioService";

// Componente que representa el modal del módulo de inventario.
function InventarioModal({
  cerrarInventario,
  abrirListaProductos,
}) {

  // ==========================
  // Estados del formulario
  // ==========================

  // Almacena el nombre del producto.
  const [nombre, setNombre] = useState("");

  // Almacena la descripción del producto.
  const [descripcion, setDescripcion] = useState("");

  // Almacena el precio de venta.
  const [precioVenta, setPrecioVenta] = useState("");

  // Almacena el precio de compra.
  const [precioCompra, setPrecioCompra] = useState("");

  // Almacena el porcentaje de IVA del producto.
  const [iva, setIva] = useState("");

  // Almacena la cantidad disponible en inventario.
  const [cantidad, setCantidad] = useState("");

  // ==========================
  // Guardar producto
  // ==========================

  /*
    Función que recopila la información del formulario,
    valida los datos mediante el servicio de inventario
    y guarda el producto.
  */
  function handleGuardar() {

    const resultado = guardarProducto({
      nombre,
      descripcion,
      valorVenta: Number(precioVenta),
      valorCompra: Number(precioCompra),
      impuesto: Number(iva),
      cantidad: Number(cantidad)
    });

    // Si ocurre un error durante la validación,
    // se muestra un mensaje y se detiene la ejecución.
    if (resultado.error) {
      alert(resultado.error);
      return;
    }

    // ==========================
    // Limpiar formulario
    // ==========================

    // Restablece todos los campos después de guardar el producto.
    setNombre("");
    setDescripcion("");
    setPrecioVenta("");
    setPrecioCompra("");
    setIva("");
    setCantidad("");

    // Informa al usuario que el registro fue exitoso.
    alert("Producto guardado correctamente");
  }

  return (
    <div className="modal">

      <div className="modal-content">

        {/* Botón para cerrar el módulo de inventario */}
        <span
          className="close"
          onClick={cerrarInventario}
        >
          ✖
        </span>

        {/* Título principal */}
        <h2>Inventario</h2>

        {/* Título del formulario */}
        <h3>Formulario de producto</h3>

        <div className="cardInventario">

          {/* Campo para ingresar el nombre del producto */}
          <label>Nombre del producto</label>

          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />

          {/* Campo para ingresar la descripción */}
          <label>Descripción</label>

          <input
            type="text"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
          />

          {/* Campo para ingresar el precio de venta */}
          <label>Precio de venta</label>

          <input
            type="number"
            value={precioVenta}
            onChange={(e) => setPrecioVenta(e.target.value)}
          />

          {/* Campo para ingresar el precio de compra */}
          <label>Precio de compra</label>

          <input
            type="number"
            value={precioCompra}
            onChange={(e) => setPrecioCompra(e.target.value)}
          />

          {/* Campo para ingresar el porcentaje de IVA */}
          <label>IVA (%)</label>

          <input
            type="number"
            value={iva}
            onChange={(e) => setIva(e.target.value)}
          />

          {/* Campo para ingresar la cantidad del producto */}
          <label>Cantidad</label>

          <input
            type="number"
            value={cantidad}
            onChange={(e) => setCantidad(e.target.value)}
          />

          {/* Botón para guardar el producto en el inventario */}
          <button
            className="btn btn-primary"
            onClick={handleGuardar}
          >
            Guardar producto
          </button>

          {/*
            Botón para limpiar todos los campos del formulario
            y comenzar un nuevo registro.
          */}
          <button
            className="btn btn-danger"
            onClick={() => {
              setNombre("");
              setDescripcion("");
              setPrecioVenta("");
              setPrecioCompra("");
              setIva("");
              setCantidad("");
            }}
          >
            Nuevo formulario
          </button>

          {/*
            Botón que abre la ventana donde se visualizan
            todos los productos registrados.
          */}
          <button
            className="btn"
            onClick={abrirListaProductos}
          >
            Ver Productos Ingresados
          </button>

        </div>

      </div>

    </div>
  );
}

// Exporta el componente para ser utilizado en otros módulos.
export default InventarioModal;