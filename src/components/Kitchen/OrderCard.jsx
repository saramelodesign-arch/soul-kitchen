import StatusButton from "./StatusButton";

//Representa um pedido individual na cozinha
export default function OrderCard({ order, onStatusChange }) {             
return (
  <li className="order-card">
    <h3>Pedido #{order.id}</h3> 
    <p><strong>Cliente:</strong> {order.cliente}</p> 
    <p><strong>Estado:</strong><span className={`order-status status-${order.status.replace("", "")}`}>{order.status}</span></p> 

    <h4><strong>Pratos:</strong></h4>
    <ul>
      {order.items.map((item, index) => ( 
      <li key={index}>{item.name} - {item.price} $</li>
      ))}
    </ul>

      {/* Ações - mudar o estado do pedido */}
      <div className="actions">
      {order.status === "pendente" && (
        <StatusButton 
          order={order}
          nextStatus="em confeção"
          onStatusChange={onStatusChange}
        >
          Marcar como EM CONFEÇÃO
        </StatusButton>
      )}

      {order.status === "em confeção" && (
        <StatusButton 
          order={order}
          nextStatus="pronto"
          onStatusChange={onStatusChange}
        >
          Marcar como PRONTO
        </StatusButton>
      )}

      {order.status === "pronto" && (
        <StatusButton 
          order={order}
          nextStatus="entregue"
          onStatusChange={onStatusChange}
        >
          Marcar como ENTREGUE
        </StatusButton>
      )}
      </div>
    </li>
  );
}

//Resumindo, OrderCard*: recebe um pedido, mostra dados e muda o estado ao clicar o botão com onStatusChange