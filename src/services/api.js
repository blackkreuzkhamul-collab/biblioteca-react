const API_BASE_URL = "import.meta.env.VITE_API_BASE_URL";

export async function getCatalogo() {
  const response = await fetch(`${API_BASE_URL}/api/libros`);

  if (!response.ok) {
    throw new Error("Error al obtener el catálogo");
  }

  return response.json();
}

export async function getLibroPorId(id) {
  const response = await fetch(`${API_BASE_URL}/api/libros/${id}`);

  if (!response.ok) {
    throw new Error("Error al obtener el detalle del libro");
  }

  return response.json();
}

export async function buscarLibros(query) {
  const response = await fetch(`${API_BASE_URL}/api/libros/search?q=${query}`);

  if (!response.ok) {
    throw new Error("Error al buscar libros");
  }

  return response.json();
}

export async function sugerirLibros(query) {
  const response = await fetch(`${API_BASE_URL}/api/libros/suggest?q=${query}`);

  if (!response.ok) {
    throw new Error("Error obteniendo sugerencias");
  }

  return response.json();
}

export async function librosPorCategoria(cat) {
  const response = await fetch(`${API_BASE_URL}/api/libros?categoria=${cat}`);

  if (!response.ok) {
    throw new Error("Error filtrando por categoría");
  }

  return response.json();
}