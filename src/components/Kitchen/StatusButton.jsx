
export default function StatusButton({ order, nextStatus, onStatusChange, children }) {
  return (
    <button
      className={`status-btn ${nextStatus.replace(" ", "-")}`}
      onClick={() => onStatusChange(order, nextStatus)}>
      {children}
    </button>           
  );
}
//Componente reutilizável que recebe: order (pedido), nextStatus (String com o próximo estado),
//onStatusChange (função da KitchenPage), children (texto do botão)