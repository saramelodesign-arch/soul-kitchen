

const API_URL = "http://localhost:3000/users"; 
// → certifica-te que tens "users" no db.json / json-server

// GET: ler todos os users registados
export async function getUsers() {
  const res = await fetch(API_URL);

  if (!res.ok) {
    throw new Error("Erro ao carregar utilizadores");
  }

  const data = await res.json();
  return data;
}

// POST: criar um novo user
export async function createUser(newUser) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newUser),
  });

  if (!res.ok) {
    throw new Error("Erro ao criar utilizador");
  }

  const data = await res.json();
  return data;
}
