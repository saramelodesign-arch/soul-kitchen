//Os cozinheiros vão ver os pedidos dos clientes
//Aqui vão estar as funcionalidades de mudar estado do pedido
import { useState, useEffect } from "react";
import { getOrders, updateOrder } from "../services/ordersService";
import OrdersList from "../components/Kitchen/OrdersList";
import "../styles/KitchenPage.css"

export default function KitchenPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

//Carrega pedidos quando a página abre
useEffect(() => {
  async function fetchOrders() {
    const data = await getOrders();

    // filtrar apenas pedidos válidos
    const validOrders = data.filter(o => o.items && o.items.length > 0);

    // ordenar
    validOrders.sort((a, b) => a.id.localeCompare(b.id));

    setOrders(validOrders);
    setLoading(false);
  }

  fetchOrders();
}, []);

  //Corre apenas uma vez

  //Mudar o estado do pedido
  const handleStatusChange = async (order, newStatus) => {

    //Copiar pedido + novo estado
    const updatedOrder = {...order, status: newStatus};

    //PUT para API
    const updated = await updateOrder(order.id, updatedOrder);

    //Atualizar state local (trocar s+o o pedido modificado)
    setOrders(prev =>
      prev.map(o => (o.id === order.id ? updated : o))
    );
  };
  
  //Enquanto carrega
  if (loading) return <p>A carregar pedidos...</p>;
  
  //Quando já carregou
  return (
    <div className="Kitchen-page">
      <h2>Pedidos da Cozinha</h2>
      
      <OrdersList  orders={orders} onStatusChange={handleStatusChange}/>
    </div>
  );
}



