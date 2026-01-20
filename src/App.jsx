import './App.css';
import { RouterProvider } from 'react-router-dom';
import router from './router/router';


function App() {
  return <RouterProvider router={router} />;
}
// O App.jsx é o ponto de entrada visual da Aplicação
//Quando se usa React Router todo o sistema de navegação corre dentro do RouterProvider
//O RouterProvider, recebe o objecto router e controla toda a navegação da App:
//Lê o ficheiro router.jsx
//decide qual página mostrar
//injecta o <Layout /> (layout principal)
//Coloca o <Outlet /> (renderiza o que está dentro do Outlet)
//gere a ErrorPage
//distribui as rotas todas
//O router é como uma lista de instruções, quem lê e executa é o RouterProvider

export default App;
