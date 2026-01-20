//Renderiza um item do carrinho: recebe item e a função remover

export default function CartItem({ item, onRemove }) {
  return (
    <li className="cart-item">
      {item.name} — {item.price} €
      <button onClick={() => onRemove(item.id)}>Remover</button>
    </li>
  );
}
