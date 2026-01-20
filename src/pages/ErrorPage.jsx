import { Link } from "react-router-dom"; 
//Link é um componente do React Router que substitui o <a href="">
//Permite navegar entre páginas sem recarregar o site todo
//Link só existe na biblioteca React por isso tem de ser importado antes de usar

//Usamos export default function porque cada ficheiro tem apenas um componente principal
export default function ErrorPage() {
  return (
    <div id="container">
      <h2>Ups! Esta página não existe</h2>
      <Link to="/">Voltar para Home</Link>
    </div>
  );
}
