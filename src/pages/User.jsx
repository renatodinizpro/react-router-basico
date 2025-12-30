//Importa o hook que lê parâmetros de URL
import { useParams } from "react-router-dom";

function User() {
  //Pega os parâmetros da URL
  const params = useParams();

  return (
    <div>
      <h1>Página do Usuário</h1>
      {/* //Exibe o ID que veio da URL */}
      <p>ID do usuário:{params.id}</p>
    </div>
  );
}

export default User;
