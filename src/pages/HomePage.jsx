import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function HomePage() {
  const { user } = useContext(AuthContext);

  return (
    <section className="home-page fade-in">

      {/* HERO */}
      <div className="hero">
        <h1 className="hero-title">Alma & Sabor</h1>
        <p className="hero-subtitle">O sabor que toca a alma.</p>

        {/* Se não estiver autenticado → CTA para login/registro */}
        {!user && (
          <div className="hero-cta">
            <Link to="/login" className="btn btn-primary">Entrar</Link>
            <Link to="/register" className="btn btn-secondary">Criar Conta</Link>
          </div>
        )}

        {/* Se estiver autenticado → CTA personalizada */}
        {user && (
          <div className="hero-cta">
            {user.role === "gestor" && (
              <Link to="/gestor/menu" className="btn btn-primary">Gerir Menu</Link>
            )}

            {user.role === "consumidor" && (
              <Link to="/consumidor/menu" className="btn btn-primary">Explorar Ementa</Link>
            )}

            {user.role === "cozinha" && (
              <Link to="/cozinha/pedidos" className="btn btn-primary">Ver Pedidos</Link>
            )}
          </div>
        )}
      </div>

      {/* TEXTO DE APRESENTAÇÃO */}
      <div className="section intro">
        <h2>Bem-vindo ao Alma & Sabor</h2>
        <p>
          O nosso restaurante combina tradição, sabor e alma em cada prato.  
          Aqui, cada receita é pensada para proporcionar uma experiência única,  
          rica em emoção e feita com paixão.
        </p>
        <p>
          Faça login para explorar o menu, fazer pedidos ou gerir o restaurante.
        </p>
      </div>
    </section>
  );
}
