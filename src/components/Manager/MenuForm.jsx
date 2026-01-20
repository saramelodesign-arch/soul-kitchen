//Rendiriza inputs, controla formulário, envia dados para ManagerPage via props, recolhe dados
import { useState, useEffect } from "react";

export default function MenuForm({ onSubmit, editingItem }) {

  const [name, setName] = useState("");
  const [category, setCategory] = useState("entrada");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  // Preencher ou editar o formulário consoante o modo
  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name);
      setCategory(editingItem.category);
      setPrice(editingItem.price);
      setDescription(editingItem.description || "");
    } else {
    //Limpar quando sai do modo edição
    setName("");
    setCategory("entrada");
    setPrice("");
    setDescription("");
    }
  }, [editingItem]);

  const handleSubmit = (e) => {
    e.preventDefault();

    //Validações básicas
    if (!name.trim()) {
      alert("O nome do prato é obrigatório.");
      return;
    }


    if (Number(price) <= 0){
      alert("O preço deve ser maior que zero.");
      return;
    }

    //Enviar dados para o ManagerPage
    onSubmit({
      name,
      category,
      price: Number(price),
      description
    });

    // limpar apenas se estiver a criar
    if (!editingItem) {
      setName("");
      setCategory("entrada");
      setPrice("");
      setDescription("");
    }
  };

  return (
    <form className="menu-form" onSubmit={handleSubmit}>
      <input type="text" placeholder="Nome" value={name} 
      onChange={(e) => setName(e.target.value)} required />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="entrada">Entrada</option>
        <option value="prato-principal">Prato Principal</option>
        <option value="sobremesa">Sobremesa</option>
      </select>

      <input type="number" placeholder="Preço ($)" value={price} onChange={(e) => setPrice(e.target.value)} />

      <textarea placeholder="Descrição" value={description} onChange={(e) => setDescription(e.target.value)} />

      <button type="submit">
        {editingItem ? "Guardar alterações" : "Adicionar ao menu"}
      </button>
    </form>
  );
}
