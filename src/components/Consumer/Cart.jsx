//Mostra o carrinho: todos os itens adicionados, mostra total e botão finalizar pedido

import CartItem from "./CartItem";

export default function Cart({ cartItems, onRemove, onSubmit }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart">
      <h3>O meu pedido</h3>

      {cartItems.length === 0 ? (
        <p>O carrinho está vazio.</p>
      ) : (
        <>
          <ul>
            {cartItems.map(item => (
              <CartItem 
                key={item.id}
                item={item}
                onRemove={onRemove}
              />
            ))}
          </ul>

          <p><strong>Total:</strong> {total} $</p>

          <button onClick={onSubmit}>
            Finalizar pedido
          </button>
        </>
      )}
    </div>
  );
}
