// Componente que representa la página principal del sistema.
// Recibe como propiedades las funciones para abrir
// los módulos de Facturación e Inventario.
function Home({ abrirFactura, abrirInventario }) {

  return (
    <main className="home">

      {/* Título principal de la pantalla de inicio */}
      <h2>Bienvenido a My Shop</h2>

      {/* Descripción breve del sistema */}
      <p>
        Sistema de Facturación e Inventario desarrollado con React.
      </p>

      {/* Menú principal con acceso a los diferentes módulos */}
      <div className="menu-principal">

        {/* Botón que abre el módulo de facturación */}
        <button onClick={abrirFactura}>
          Facturación
        </button>

        {/* Botón que abre el módulo de inventario */}
        <button onClick={abrirInventario}>
          Inventario
        </button>

      </div>

    </main>
  );
}

// Exporta el componente para que pueda ser utilizado en App.jsx.
export default Home;