import { useState } from "react";

export default function DishCard({ item, onAddToCart }) {
  const [added, setAdded] = useState(false); // controla o estado do botão

  const handleClick = () => {
    onAddToCart(item);      // adiciona ao carrinho
    setAdded(true);         // muda o estado do botão

    // volta ao normal depois de 1.5 seg 
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="dish-card">
      <h4>{item.name}</h4>
      <p><strong>Categoria:</strong> {item.category}</p>
      <p><strong>Preço:</strong> {item.price} €</p>
      {item.description && <p>{item.description}</p>}

      <button 
        onClick={handleClick}
        className={added ? "btn-success" : "btn-primary"}
      >
        {added ? "Adicionado!" : "Adicionar ao pedido"}
      </button>
    </div>
  );
}
