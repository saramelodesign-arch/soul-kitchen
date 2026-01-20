

export default function MenuItem({ item, onEdit, onDelete }) {
  return (
    <li className="menu-item">
      <strong>{item.name}</strong> — {item.category} — {item.price} €
      <br />
      <small>{item.description || "Sem descrição"}</small>
      <br />

      <div className="menu-actions">
      <button className="btn-edit" onClick={() => onEdit(item)}>Editar</button>
      <button className="btn-delete" onClick={() => onDelete(item.id)}>Apagar</button>
      </div>
    </li>
  );
}
