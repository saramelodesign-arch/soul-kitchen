// Recebe: menuItems (array), onEdit (função), onDelete (função)
import MenuItem from "./MenuItem";

export default function MenuList({ menuItems, onEdit, onDelete }) {

  // Caso o menu esteja vazio
  if (!menuItems || menuItems.length === 0) {
    return <p>Ainda não existem pratos no menu.</p>;
  }

  return (
    <ul className="menu-list">
      {menuItems.map((item) => (
        <MenuItem
          key={item.id}
          item={item}
          onEdit={() => onEdit(item)}
          onDelete={() => onDelete(item.id)}
        />
      ))}
    </ul>
  );
}
