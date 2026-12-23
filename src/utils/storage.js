// Clave utilizada para almacenar los productos en localStorage.
const STORAGE_KEY = "productos";

// ==========================================
// Obtener todos los productos
// ==========================================

/*
  Recupera los productos almacenados en el
  almacenamiento local del navegador.

  Si no existen datos almacenados, devuelve
  un arreglo vacío.
*/
export function loadProductsFromStorage() {

  // Obtiene la información almacenada con la clave definida.
  const datos = localStorage.getItem(STORAGE_KEY);

  // Convierte los datos de formato JSON a un arreglo de objetos.
  // Si no existen datos, retorna un arreglo vacío.
  return datos ? JSON.parse(datos) : [];

}

// ==========================================
// Guardar todos los productos
// ==========================================

/*
  Guarda la lista completa de productos
  en el almacenamiento local del navegador.
*/
export function saveProductsToStorage(productos) {

  // Convierte el arreglo de productos a formato JSON
  // y lo almacena utilizando la clave definida.
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(productos)
  );

}

// ==========================================
// Alias de funciones
// ==========================================

/*
  Alias que permiten utilizar nombres más descriptivos
  al importar estas funciones en otros módulos.
*/

// Alias para obtener los productos almacenados.
export const obtenerProductos = loadProductsFromStorage;

// Alias para guardar los productos.
export const guardarProductos = saveProductsToStorage;