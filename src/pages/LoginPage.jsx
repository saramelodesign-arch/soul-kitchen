import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { getUsers } from "../services/usersService";
import "../styles/Auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // 1) Buscar todos os utilizadores do JSON Server
      const users = await getUsers();

      // 2) Procurar user com email e password iguais
      const foundUser = users.find(
        (u) => u.email === email && u.password === password
      );

      // 3) Se não encontrar → avisar + ir para registo
      if (!foundUser) {
        alert("Utilizador não encontrado ou password inválida.");
        navigate("/register");
        return;
      }

      // 4) Login bem sucedido → guardar no AuthContext + localStorage
      login(foundUser);

      // 5) Redirecionar conforme o role
      if (foundUser.role === "gestor") {
        navigate("/gestor/menu");
      } else if (foundUser.role === "consumidor") {
        navigate("/consumidor/menu");
      } else if (foundUser.role === "cozinha") {
        navigate("/cozinha/pedidos");
      } else {
        // fallback: se por algum motivo não tiver role
        navigate("/");
      }
    } catch (error) {
      console.error("Erro no login:", error);
      alert("Não foi possível fazer login. Verifica o servidor e tenta de novo.");
    }
  };

  return (
    <div className="auth-wrapper">
    <div className="auth-card">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          name="email"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          name="password"
        />
        <button className="btn-primary">Entrar</button>
        </form>
        <p className="auth-link">Ainda não tem conta? <a href="/register">Criar conta</a></p>
        </div>
        </div>
  );
}

export default Login;
