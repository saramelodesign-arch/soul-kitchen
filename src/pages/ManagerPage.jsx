//Esta será a página onde o gestor adiciona e edita o menu
// Página do Gestor: CRUD do Menu
import { useState, useEffect } from "react";
import { getMenu, addMenuItem, deleteMenuItem, updateMenuItem } from "../services/menuService";

import MenuForm from "../components/Manager/MenuForm";
import MenuList from "../components/Manager/MenuList";
import "../styles/ManagerPage.css";

export default function ManagerPage() {

  const [menuItems, setMenuItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);

  // Carregar o menu ao abrir a página
  useEffect(() => {
    async function fetchMenu() {
      const data = await getMenu();

      // CORREÇÃO: ordenar corretamente OU remover sort
      const ordered = data.sort((a, b) =>
        a.name.localeCompare(b.name)
      );

      setMenuItems(ordered);
    }
    fetchMenu();
  }, []);

  // Criar ou editar prato
  const handleSubmit = async (item) => {
    if (!item.name || !item.price) {
      alert("Nome e preço são obrigatórios.");
      return;
    }

    // EDITAR
    if (editingItem) {
      const updated = await updateMenuItem(editingItem.id, { ...editingItem, ...item });

      setMenuItems((prev) =>
        prev.map((m) => (m.id === editingItem.id ? updated : m))
      );

      setEditingItem(null);

    } else {
      // CRIAR
      const created = await addMenuItem(item);

      setMenuItems((prev) =>
        [...prev, created].sort((a, b) => a.name.localeCompare(b.name))
      );
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
  };

  const handleDelete = async (id) => {
    await deleteMenuItem(id);
    setMenuItems((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div className="manager-page">
      <h2>Painel do Gestor</h2>
      <p>Aqui o gestor poderá criar, editar ou remover pratos do menu do restaurante.</p>

      <h3>{editingItem ? "Editar prato" : "Adicionar novo prato"}</h3>

      <MenuForm onSubmit={handleSubmit} editingItem={editingItem} />

      <h3>Menu:</h3>

      <MenuList
        menuItems={menuItems}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
