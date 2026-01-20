import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { createUser } from "../services/usersService";
import "../styles/Auth.css";

function Register() {
  // Estado local -> inputs do formulário
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  // Função register do contexto
  const { register } = useContext(AuthContext);

  const navigate = useNavigate();

  // ATENÇÃO: async por causa do POST
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !password || !role) {
      alert("Por favor preencha todos os campos.");
      return;
    }

    const newUser = { name, email, password, role };

    try {
      // 1) criar user no JSON Server (POST)
      const createdUser = await createUser(newUser);

      // 2) guardar no localStorage através do contexto (segue diapositivos)
      register(createdUser);

      // 3) redirecionar para login
      navigate("/login");
    } catch (error) {
      console.error("Erro no registo:", error);
      alert("Não foi possível criar a conta. Tenta novamente.");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
      <h2>Registar</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          name="name"
        />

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
          minLength={4}
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
          name="role"
        >
          <option value="">Selecione o papel</option>
          <option value="gestor">Gestor</option>
          <option value="consumidor">Consumidor</option>
          <option value="cozinha">Cozinha</option>
        </select>

        <button type="submit">Criar Conta</button>
      </form>
    </div>
    </div>
  );
}

export default Register;
