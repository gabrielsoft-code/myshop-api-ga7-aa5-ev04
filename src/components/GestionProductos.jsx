// Importa los hooks useState y useEffect desde React.
import { useState, useEffect } from "react";

// Importa las funciones del servicio de inventario.
import {
  obtenerProductos,
  buscarProductos,
  eliminarProducto,
} from "../services/inventarioService";

// Componente encargado de la gestión de los productos registrados.
function GestionProductos({
  cerrarGestion,
  abrirEditarProducto,
}) {

  // ==========================
  // Estados del componente
  // ==========================

  // Almacena el texto ingresado en el buscador.
  const [textoBusqueda, setTextoBusqueda] = useState("");

  // Almacena la lista de productos que se mostrarán en pantalla.
  const [productos, setProductos] = useState([]);

  // ==========================
  // Cargar productos
  // ==========================

  /*
    Cuando el componente se monta por primera vez,
    obtiene todos los productos almacenados en el inventario
    y los carga en el estado.
  */
  useEffect(() => {
    setProductos(obtenerProductos());
  }, []);

  // ==========================
  // Buscar productos
  // ==========================

  /*
    Busca productos según el texto ingresado.
    Si el campo está vacío, vuelve a mostrar
    todos los productos registrados.
  */
  function handleBuscar() {

    if (textoBusqueda.trim() === "") {
      setProductos(obtenerProductos());
      return;
    }

    setProductos(buscarProductos(textoBusqueda));

  }

  // ==========================
  // Eliminar producto
  // ==========================

  /*
    Solicita confirmación al usuario antes de eliminar
    un producto del inventario.
  */
  function handleEliminar(id) {

    if (!window.confirm("¿Desea eliminar este producto?")) {
      return;
    }

    // Elimina el producto y actualiza la lista mostrada.
    const nuevosProductos = eliminarProducto(id);

    setProductos(nuevosProductos);

  }

  return (

    <div id="modalGestionarProductos" className="modal">

      <div className="modal-content">

        {/* Botón para cerrar la ventana de gestión */}
        <span
          className="close"
          onClick={cerrarGestion}
        >
          ✖
        </span>

        <div className="container">

          {/* Título principal */}
          <h1>Gestión de Inventario de Productos</h1>

          {/* Mensaje informativo para el usuario */}
          <div className="info-message">
            Encuentra tus productos usando el buscador. Luego selecciona un producto para editarlo o eliminarlo.
          </div>

          {/* Sección del buscador */}
          <div className="form-group">

            <label>
              Buscar Producto por Nombre
            </label>

            {/* Campo para escribir el nombre del producto */}
            <input
              type="text"
              placeholder="Escribe el nombre del producto..."
              value={textoBusqueda}
              onChange={(e) => setTextoBusqueda(e.target.value)}
            />

            <div className="button-group">

              {/* Botón para realizar la búsqueda */}
              <button
                className="btn btn-primary"
                onClick={handleBuscar}
              >
                Buscar Productos
              </button>

            </div>

          </div>

          {/* Título de los resultados */}
          <h2>Resultados de la Búsqueda</h2>

          <div
            id="searchResults"
            className="product-card-list"
          >

            {/* Si no existen productos se muestra un mensaje */}
            {productos.length === 0 ? (

              <p className="text-center">
                No hay productos para mostrar.
              </p>

            ) : (

              // Recorre el arreglo de productos para generar una tarjeta por cada uno.
              productos.map((producto) => (

                <div
                  key={producto.id}
                  className="product-card"
                >

                  {/* Nombre del producto */}
                  <h3>{producto.nombre}</h3>

                  {/* Descripción */}
                  <p>
                    <strong>Descripción:</strong>{" "}
                    {producto.descripcion}
                  </p>

                  {/* Precio de venta */}
                  <p>
                    <strong>Venta:</strong>
                    ${producto.valorVenta}
                  </p>

                  {/* Precio de compra */}
                  <p>
                    <strong>Compra:</strong>
                    ${producto.valorCompra}
                  </p>

                  {/* Porcentaje de IVA */}
                  <p>
                    <strong>IVA:</strong>
                    {producto.impuesto}%
                  </p>

                  {/* Cantidad disponible */}
                  <p>
                    <strong>Cantidad:</strong>
                    {producto.cantidad}
                  </p>

                  <div className="button-group">

                    {/*
                      Botón para editar el producto seleccionado.
                      Envía el objeto completo al componente de edición.
                    */}
                    <button
                      className="btn btn-success"
                      onClick={() => {
                        console.log("Producto enviado:", producto);
                        abrirEditarProducto(producto);
                      }}
                    >
                      Editar
                    </button>

                    {/*
                      Botón para eliminar el producto del inventario.
                    */}
                    <button
                      className="btn btn-danger"
                      onClick={() => handleEliminar(producto.id)}
                    >
                      Eliminar
                    </button>

                  </div>

                </div>

              ))

            )}

          </div>

        </div>

      </div>

    </div>

  );

}

// Exporta el componente para utilizarlo en otros módulos.
export default GestionProductos;