// Importa los hooks useState y useEffect desde React.
import { useEffect, useState } from "react";

// Importa la función encargada de actualizar un producto en el inventario.
import { actualizarProducto } from "../services/inventarioService";

// Componente que representa el modal para editar un producto existente.
function EditarProductoModal(props) {

  // Muestra en consola las propiedades recibidas para facilitar la depuración.
  console.log("Props recibidas:", props);

  // Extrae las propiedades recibidas desde el componente padre.
  const { producto, cerrarEditar } = props;

  // ==========================
  // Estados del formulario
  // ==========================

  // Almacena el identificador del producto.
  const [id, setId] = useState("");

  // Almacena el nombre del producto.
  const [nombre, setNombre] = useState("");

  // Almacena la descripción del producto.
  const [descripcion, setDescripcion] = useState("");

  // Almacena la cantidad disponible.
  const [cantidad, setCantidad] = useState("");

  // Almacena el precio de venta.
  const [precioVenta, setPrecioVenta] = useState("");

  // Almacena el precio de compra.
  const [precioCompra, setPrecioCompra] = useState("");

  // Almacena el porcentaje de IVA.
  const [iva, setIva] = useState("");

  // ==========================
  // Cargar información
  // ==========================

  /*
    Cada vez que cambia el producto recibido,
    se cargan sus datos en los estados del formulario.
  */
  useEffect(() => {

    // Si no existe un producto seleccionado, no realiza ninguna acción.
    if (!producto) return;

    setId(producto.id);
    setNombre(producto.nombre);
    setDescripcion(producto.descripcion);
    setCantidad(producto.cantidad);
    setPrecioVenta(producto.valorVenta);
    setPrecioCompra(producto.valorCompra);
    setIva(producto.impuesto);

  }, [producto]);

  // ==========================
  // Guardar cambios
  // ==========================

  /*
    Actualiza la información del producto utilizando
    los datos modificados por el usuario.
  */
  function handleGuardar(e) {

    // Evita el comportamiento por defecto del formulario.
    e.preventDefault();

    // Crea un objeto con la información actualizada.
    const productoActualizado = {
      id,
      nombre,
      descripcion,
      cantidad: Number(cantidad),
      valorVenta: Number(precioVenta),
      valorCompra: Number(precioCompra),
      impuesto: Number(iva),
    };

    // Envía la información al servicio para actualizar el producto.
    actualizarProducto(productoActualizado);

    // Informa al usuario que la actualización fue exitosa.
    alert("Producto actualizado correctamente.");

    // Cierra el modal de edición.
    cerrarEditar();
  }

  // Muestra el producto recibido en la consola para depuración.
  console.log("Producto recibido:", producto);

  return (
    <div
      id="editProductModal"
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editModalTitle"
    >

      <div className="modal-content">

        {/* Encabezado del modal */}
        <div className="modal-header">

          <h2 id="editModalTitle">
            Editar Producto:
            <span> {nombre}</span>
          </h2>

          {/* Botón para cerrar el modal */}
          <button
            className="close-button"
            aria-label="Cerrar modal"
            onClick={cerrarEditar}
          >
            ✖
          </button>

        </div>

        {/* Formulario de edición */}
        <form
          id="editProductForm"
          onSubmit={handleGuardar}
        >

          {/* Campo del identificador */}
          <div className="form-group">

            <label htmlFor="editProductId">
              ID del Producto:
            </label>

            <input
              type="text"
              id="editProductId"
              value={id}
              readOnly
            />

          </div>

          {/* Campo del nombre */}
          <div className="form-group">

            <label htmlFor="editProductNombre">
              Nombre:
            </label>

            <input
              type="text"
              id="editProductNombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />

          </div>

          {/* Campo de la descripción */}
          <div className="form-group">

            <label htmlFor="editProductDescripcion">
              Descripción:
            </label>

            <textarea
              id="editProductDescripcion"
              rows="4"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              aria-label="Editar descripción del producto"
            ></textarea>

          </div>

          {/* Campo de la cantidad */}
          <div className="form-group">

            <label htmlFor="editProductCantidad">
              Cantidad:
            </label>

            <input
              type="number"
              id="editProductCantidad"
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
              aria-label="Editar cantidad del producto"
            />

          </div>

          {/* Campo del precio de venta */}
          <div className="form-group">

            <label htmlFor="editProductPrecioVenta">
              Precio de venta:
            </label>

            <input
              type="number"
              id="editProductPrecioVenta"
              value={precioVenta}
              onChange={(e) => setPrecioVenta(e.target.value)}
              aria-label="Editar precio de venta del producto"
            />

          </div>

          {/* Campo del precio de compra */}
          <div className="form-group">

            <label htmlFor="editProductPrecioCompra">
              Precio de compra:
            </label>

            <input
              type="number"
              id="editProductPrecioCompra"
              value={precioCompra}
              onChange={(e) => setPrecioCompra(e.target.value)}
              aria-label="Editar precio de compra del producto"
            />

          </div>

          {/* Campo del IVA */}
          <div className="form-group">

            <label htmlFor="editProductIVA">
              IVA:
            </label>

            <input
              type="number"
              id="editProductIVA"
              value={iva}
              onChange={(e) => setIva(e.target.value)}
              aria-label="Editar IVA del producto"
            />

          </div>

          {/* Botones de acción */}
          <div className="button-group">

            {/* Guarda las modificaciones realizadas */}
            <button
              className="btn btn-success"
              type="submit"
            >
              Guardar Cambios
            </button>

            {/* Cancela la edición y cierra el modal */}
            <button
              className="btn btn-secondary"
              type="button"
              onClick={cerrarEditar}
            >
              Cancelar
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

// Exporta el componente para ser utilizado en otros módulos.
export default EditarProductoModal;