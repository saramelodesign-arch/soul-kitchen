import { useContext } from "react"; //para ir buscar o user
import { Link } from "react-router-dom"; //para navegar
import { AuthContext } from "../../../contexts/AuthContext"; //Importar contexto de autenticação

//Criar componente
export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  //Estrutura base da navbar
  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* LOGO / NOME DO RESTAURANTE */}
        <div className="nav-brand">
          <Link to="/">Alma & Sabor</Link>
        </div>

        {/* LINKS PRINCIPAIS */}
        <ul className="nav-links">

          {/* Não autenticado */}
          {!user && (
            <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Registar</Link></li>
            </>
          )}

          {/* Links para cada role */ }
          {/* Gestor */}
          {user?.role === "gestor" && (
            <li><Link to="/gestor/menu">Menu do Gestor</Link></li>
          )}

          {/* Consumidor */}
          {user?.role === "consumidor" && (
            <li><Link to="/consumidor/menu">Menu do Consumidor</Link></li>
          )}

          {/* Cozinha */}
          {user?.role === "cozinha" && (
            <li><Link to="/cozinha/pedidos">Pedidos da Cozinha</Link></li>
          )}

    

        {/* USER + LOGOUT */}
        {user && (
        <li>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </li>
        )}
        </ul>
      </div>
    </nav>
  );
}
