

const API_URL = "http://localhost:3000/menu";

/* GET → Lista de pratos */
export async function getMenu() {
  const response = await fetch(API_URL);
  return response.json(); // devolve array de pratos
}

/* POST → Adicionar prato */
export async function addMenuItem(item) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(item)
  });

  return response.json(); // devolve prato criado
}

/*DELETE → Apagar prato */
export async function deleteMenuItem(id) {
  await fetch(`http://localhost:3000/menu/${id}`, {
    method: "DELETE"
  });
}

/* PUT → Atualizar prato */
export async function updateMenuItem(id, updatedItem) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(updatedItem)
  });

  return response.json(); // devolve prato atualizado
}
