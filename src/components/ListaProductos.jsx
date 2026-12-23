// Importa los hooks useState y useEffect desde React.
import { useEffect, useState } from "react";

// Importa la función que obtiene los productos almacenados en el inventario.
import { obtenerProductos } from "../services/inventarioService";

// Componente que muestra la lista de productos registrados.
function ListaProductos({
  cerrarLista,
  abrirGestionProductos,
}) {

  // ==========================
  // Estado del componente
  // ==========================

  // Almacena la lista de productos obtenidos del inventario.
  const [productos, setProductos] = useState([]);

  // ==========================
  // Cargar productos
  // ==========================

  /*
    Cuando el componente se carga por primera vez,
    obtiene todos los productos almacenados y los guarda
    en el estado para mostrarlos en pantalla.
  */
  useEffect(() => {
    const lista = obtenerProductos();
    setProductos(lista);
  }, []);

  return (
    <div
      id="modalListaProductos"
      className="modal"
    >
      <div className="modal-content">

        {/* Botón para cerrar el modal */}
        <span
          className="close"
          onClick={cerrarLista}
        >
          ✖
        </span>

        {/* Título principal */}
        <h2>Lista de productos ingresados</h2>

        {/* Sección de botones de acciones */}
        <div className="seccion">

          <div className="buttons">

            {/* Abre el módulo de gestión de productos */}
            <button
              className="btn btn-primary"
              onClick={abrirGestionProductos}
            >
              Ver Gestionar Productos
            </button>

            {/* Botón reservado para la exportación de productos */}
            <button
              className="btn btn-primary"
            >
              Exportar
            </button>

          </div>

        </div>

        {/* Sección donde se muestran los productos registrados */}
        <div className="seccion">

          {/* Contenedor con desplazamiento vertical para listas extensas */}
          <div
            style={{
              maxHeight: "300px",
              overflowY: "auto",
              border: "1px solid #ccc",
              padding: "10px"
            }}
          >

            {/* Si no existen productos registrados, muestra un mensaje */}
            {productos.length === 0 ? (

              <p>No hay productos ingresados.</p>

            ) : (

              // Recorre el arreglo de productos y genera una ficha para cada uno.
              productos.map((producto) => (

                <div
                  key={producto.id}
                  style={{
                    borderBottom: "1px solid #ccc",
                    padding: "10px 0"
                  }}
                >

                  {/* Identificador del producto */}
                  <strong>ID:</strong> {producto.id}
                  <br />

                  {/* Nombre del producto */}
                  <strong>Nombre:</strong> {producto.nombre}
                  <br />

                  {/* Descripción del producto */}
                  <strong>Descripción:</strong> {producto.descripcion}
                  <br />

                  {/* Cantidad disponible en inventario */}
                  <strong>Cantidad:</strong> {producto.cantidad}
                  <br />

                  {/* Precio de venta */}
                  <strong>Precio Venta:</strong> $
                  {producto.valorVenta}
                  <br />

                  {/* Precio de compra */}
                  <strong>Precio Compra:</strong> $
                  {producto.valorCompra}
                  <br />

                  {/* Porcentaje de IVA */}
                  <strong>IVA:</strong>{" "}
                  {producto.impuesto}%

                </div>

              ))

            )}

          </div>

        </div>

      </div>
    </div>
  );
}

// Exporta el componente para ser utilizado en otros módulos.
export default ListaProductos;