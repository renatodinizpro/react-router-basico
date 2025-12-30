//Importa as ferramentas (Suspense e lazy) do React
import { Suspense, lazy } from "react";

//Importa as ferramentas de rota
import { Routes, Route } from "react-router-dom";

// A IMPOTAÇÃO lazy DAS PÁGINAS SUBSTITUI ESSAS ABAIXO QUE SÃO IMPORTAÇÕES COMUMS SEM lazy(estão aqui comentadas so a titulo de exemplo para melhor entendimento de iniciantes - devem ser excluidas)
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Contact from "./pages/Contact";

//Importa Layout
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

// IMPORTAÇÃO LAZY DAS PÁGINAS
// Essas páginas só serão carregadas quando o usuário acessar a rota
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const User = lazy(() => import("./pages/User"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  return (
    <div>
      {/* Header e Sidebar aparecem em todas as páginas */}
      <Header />

      <Sidebar />

      {/* Suspense controla o loading das páginas */}
      <Suspense fallback={<p>Carregando página</p>}>
        {/* Aqui ficam todas as rotas(páginas) */}
        <Routes>
          {/* E Cada pagina(rota) fica em uma Route */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/user/:id" element={<User />} />

          {/* ROTA 404 - SEMPRE POR ÚLTIMO("*"-significa "Qualquer rota que não foi definida acima") */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      {/* Footer aparece em todas as páginas */}
      <Footer />
    </div>
  );
}

export default App;
