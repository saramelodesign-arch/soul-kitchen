import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layout/Layout";
import HomePage from "../pages/HomePage";
import ErrorPage from "../pages/ErrorPage";
import Login from "../pages/LoginPage";
import Register from "../pages/RegisterPage";
import ProtectedRoute from "../components/ProtectedRoute";
import ManagerPage from "../pages/ManagerPage";
import ConsumerPage from "../pages/ConsumerPage";
import KitchenPage from "../pages/KitchenPage";

export const router = createBrowserRouter([
  {
    path: "/", //Rota raíz
    element: <Layout />, //Vai tudo dentro do layout
    errorElement: <ErrorPage />, //Aparece quando a rota não existe
    children: [{ index: true, element: <HomePage /> },
               { path: "login", element: <Login />,},
               { path: "register", element: <Register />},

               { path: "gestor/menu", element: ( <ProtectedRoute role="gestor"> <ManagerPage /> </ProtectedRoute> ),}, 
               { path: "consumidor/menu", element: (<ProtectedRoute role="consumidor"> <ConsumerPage /> </ProtectedRoute>)},
               { path: "cozinha/pedidos", element: (<ProtectedRoute role="cozinha"> <KitchenPage /> </ProtectedRoute>)},
    ], //Rotas dentro do layout //Index: true renderiza HomePage sem precisar de path
  },
]);

export default router;
