//Recebe o array de orders e mostra: mensagem se estiver vazio, lista <OrderCard /> se tiver pedidos

import OrderCard from "./OrderCard";

export default function OrdersList({ orders, onStatusChange }) {

  //Se não houver pedidos mostra mensagem e termina
  if (!orders.length === 0) {
    return <p>Não há pedidos no momento.</p>
  }

  //Caso haja pedidos, devolve a lista
  return (
    <ul className="order-list">
    {orders.map((order) => (
      <OrderCard key={order.id} order={order} onStatusChange={onStatusChange}/>
    ))}
    </ul>
  );
}

//OrdersList mostra uma lista e é a ponte entre KitchenPage e OrderCard