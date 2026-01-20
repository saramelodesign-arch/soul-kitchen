

const BASE_URL = "http://localhost:3000/orders";

// GET → obter todos os pedidos
export async function getOrders() {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Erro ao carregar pedidos");
  }

  return response.json();
}

// POST → adicionar novo pedido
export async function addOrder(order) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
  });

  if (!response.ok) {
    throw new Error("Erro ao criar pedido.");
  }

  return response.json(); // devolve pedido criado
}

// PUT → atualizar pedido existente
export async function updateOrder(id, updatedOrder) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedOrder),
  });

  if (!response.ok) {
    throw new Error("Erro ao atualizar o pedido");
  }

  return response.json(); // devolve pedido atualizado
}
