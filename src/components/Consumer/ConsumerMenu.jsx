import DishCard from "./DishCard";

export default function ConsumerMenu({ items, onAddToCart }) {

  // 1) Separar pratos por categoria
  const entradas = items.filter(i => i.category === "entrada");
  const principais = items.filter(i => i.category === "prato-principal");
  const sobremesas = items.filter(i => i.category === "sobremesa");

  // 2) Função utilitária para renderizar secções
  const renderSection = (title, data) => (
    <section className="menu-section">
      <h3 className="category-title">{title}</h3>

      {data.length === 0 ? (
        <p className="empty-category">Nenhum prato nesta categoria.</p>
      ) : (
        <div className="consumer-menu">
          {data.map(item => (
            <DishCard 
              key={item.id}
              item={item}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );


  return (
    <>
      {renderSection("Entradas", entradas)}
      {renderSection("Pratos Principais", principais)}
      {renderSection("Sobremesas", sobremesas)}
    </>
  );
}
