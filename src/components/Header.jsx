// Componente que representa el encabezado principal del sistema.
function Header() {

  return (
    <header className="header">

      {/* Nombre de la aplicación */}
      <h1>My Shop</h1>

      {/* Descripción del sistema */}
      <p>Sistema de Facturación e Inventario</p>

    </header>
  );
}

// Exporta el componente para ser utilizado en la aplicación principal.
export default Header;