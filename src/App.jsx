// Importa el hook useState desde React para manejar el estado de los componentes.
import { useState } from "react";

// Importación de todos los componentes que forman la aplicación.
import Header from "./components/Header";
import Home from "./components/Home";
import EstadoSistema from "./components/EstadoSistema";
import FacturaModal from "./components/FacturaModal";
import InventarioModal from "./components/InventarioModal";
import ListaProductos from "./components/ListaProductos";
import GestionProductos from "./components/GestionProductos";
import EditarProductoModal from "./components/EditarProductoModal";

// Componente principal de la aplicación.
function App() {

  // Estado que controla si el modal de facturación está abierto.
  const [mostrarFactura, setMostrarFactura] = useState(false);

  // Estado que controla si el modal de inventario está abierto.
  const [mostrarInventario, setMostrarInventario] = useState(false);

  // Estado que controla la visualización de la lista de productos.
  const [mostrarListaProductos, setMostrarListaProductos] = useState(false);

  // Estado que controla la apertura del módulo de gestión de productos.
  const [mostrarGestionProductos, setMostrarGestionProductos] = useState(false);

  // Estado que controla la apertura del modal para editar un producto.
  const [mostrarEditarProducto, setMostrarEditarProducto] = useState(false);

  // Almacena el producto seleccionado para ser editado.
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  // Muestra en la consola el producto seleccionado para facilitar la depuración.
  console.log("productoSeleccionado en App:", productoSeleccionado);

  return (
    <>
      {/* Encabezado principal del sistema */}
      <Header />

      {/* Pantalla de bienvenida con botones para abrir Facturación e Inventario */}
      <Home
        abrirFactura={() => setMostrarFactura(true)}
        abrirInventario={() => setMostrarInventario(true)}
      />

      {/* Componente que muestra el estado del sistema */}
      <EstadoSistema />

      {/* 
        Si mostrarFactura es verdadero, se muestra el modal de facturación.
        Se envía la función cerrarFactura para permitir cerrar el modal.
      */}
      {mostrarFactura && (
        <FacturaModal
          cerrarFactura={() => setMostrarFactura(false)}
        />
      )}

      {/*
        Si mostrarInventario es verdadero, se muestra el módulo de inventario.
        También se envía una función para abrir la lista de productos.
      */}
      {mostrarInventario && (
        <InventarioModal
          cerrarInventario={() => setMostrarInventario(false)}
          abrirListaProductos={() => setMostrarListaProductos(true)}
        />
      )}

      {/*
        Muestra la lista de productos únicamente cuando su estado es verdadero.
        Desde este componente también puede abrirse la gestión de productos.
      */}
      {mostrarListaProductos && (
        <ListaProductos
          cerrarLista={() => setMostrarListaProductos(false)}
          abrirGestionProductos={() => setMostrarGestionProductos(true)}
        />
      )}

      {/*
        Muestra el módulo de gestión de productos.
        Cuando el usuario selecciona un producto para editar:
          1. Se recibe el objeto producto.
          2. Se guarda en el estado productoSeleccionado.
          3. Se abre el modal de edición.
      */}
      {mostrarGestionProductos && (
        <GestionProductos
          cerrarGestion={() => setMostrarGestionProductos(false)}
          abrirEditarProducto={(producto) => {

            // Muestra en consola el producto recibido.
            console.log("Producto seleccionado:", producto);

            // Guarda el producto seleccionado.
            setProductoSeleccionado(producto);

            // Espera un instante antes de abrir el modal para asegurar
            // que el estado se haya actualizado correctamente.
            setTimeout(() => {
              setMostrarEditarProducto(true);
            }, 0);
          }}
        />
      )}

      {/*
        Muestra el modal para editar un producto.
        Se envía el producto seleccionado y la función para cerrar el modal.
      */}
      {mostrarEditarProducto && (
        <EditarProductoModal
          producto={productoSeleccionado}
          cerrarEditar={() => setMostrarEditarProducto(false)}
        />
      )}
    </>
  );
}

// Exporta el componente principal para ser utilizado en main.jsx.
export default App;
