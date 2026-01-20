import { useContext } from "react"; //para aceder ao user
import { Navigate } from "react-router-dom"; //para redirecionar se não tiver permissão
import { AuthContext } from "../contexts/AuthContext"; //Onde está guardado o user

//Recebe: o elemento que queremos renderizar (children), opcionalmente um role permitido (ex.: "gestor")
//ProtectedRoute verifica:
//1. Há user autenticado? -- Não -->redireciona para /Login
//2. O role do user corresponde ao role da rota? -- Não --> redireciona para /
//3. Tudo ok? Renderiza o children

//Criar o componente:
export default function ProtectedRoute({ children, role }) {
  //children=componente protegido(ex.: <ManagerPage />), role=role obrigatório para aceder (ex.: "gestor")
  const { user, loading } = useContext(AuthContext);

  //Enquanto está a carregar o localStorage, não decide nada
  if (loading) return null;

//Se não estiver autenticado, vai para Login
if (!user) {
  return <Navigate to="/login" replace />;
} 

// Se tiver autenticado mas sem role correto, vai para home
if (role && user.role !== role) {
  return <Navigate to="/" replace />; 
}

//Caso contrário entra na página
return children;
}
//ProtectedRoute funciona como um porteiro das áreas privadas: loading, user, role e children