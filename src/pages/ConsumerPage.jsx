//Aqui o consumidor vai ver o menu e fazer pedidos
import { useState, useEffect, useContext } from "react";
import { getMenu } from "../services/menuService";
import { addOrder } from "../services/ordersService";

import ConsumerMenu from "../components/Consumer/ConsumerMenu";
import Cart from "../components/Consumer/Cart";

import { AuthContext } from "../contexts/AuthContext";
import "../styles/ConsumerPage.css"

export default function ConsumerPage() {
  // Estado principal da página
  const [menu, setMenu] = useState([]); // lista de pratos disponíveis
  const [cart, setCart] = useState([]); // carrinho
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false); // controla mensagem final

  const { user } = useContext(AuthContext);

  /*1. Carregar o menu da API ao abrir a página*/
  useEffect(() => {
    async function fetchMenu() {
      const data = await getMenu();
      setMenu(data);
      setLoading(false);
    }
    fetchMenu();
  }, []);

  /*2. Adicionar prato ao carrinho*/
  const handleAddToCart = (item) => {
    setCart((prev) => [...prev, item]);
  };

  /* 3. Remover prato do carrinho*/
  const handleRemoveFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  /* 4. Enviar pedido:
        - Validar carrinho
        - Criar objeto pedido
        - POST para JSON Server
        - Limpar carrinho
        - Mostrar mensagem de sucesso */
    const handleSubmitOrder = async () => {
    // proteção adicional (embora o botão só apareça com itens)
    if (cart.length === 0) return;

    const order = {
      cliente: user?.email || "cliente anónimo",
      items: cart,
      status: "pendente",
    };

    await addOrder(order); // envia para a API
    setCart([]); // limpa carrinho
    setSuccess(true); // ativa a mensagem final
  };

  if (loading) return <p>A carregar menu...</p>;

  return (
    <section className="consumer-page">
      <h2>Menu do Restaurante</h2>

      {/*5. Mostrar mensagem de sucesso após finalizar o pedido*/}
      {success && (
        <p className="alert-success" style={{ marginTop: "16px" }}>
          O seu pedido foi enviado com sucesso!
        </p>
      )}

      {/*6. Menu de Pratos (só desaparece se success=true)*/}
      {!success && (
        <>
          <ConsumerMenu items={menu} onAddToCart={handleAddToCart} />

          <hr />

          {/* Carrinho só aparece quando success=false */}
          <Cart
            cartItems={cart}
            onRemove={handleRemoveFromCart}
            onSubmit={handleSubmitOrder}
          />
        </>
      )}
    </section>
  );
}
