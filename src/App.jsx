import { useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CookieBanner from "./components/CookieBanner";
import VoltarTopo from "./components/VoltarTopo";
import Inicio from "./pages/Inicio";
import Institucional from "./pages/Institucional";
import Noticias from "./pages/Noticias";
import Vereadores from "./pages/Vereadores";
import MesaDiretora from "./pages/MesaDiretora";
import Legislacao from "./pages/Legislacao";
import Transparencia from "./pages/Transparencia";
import Ouvidoria from "./pages/Ouvidoria";

const TITULOS_ROTAS = {
  "/": "Câmara Municipal de Tangamandápio",
  "/institucional": "Institucional - Câmara Municipal de Tangamandápio",
  "/noticias": "Notícias - Câmara Municipal de Tangamandápio",
  "/vereadores": "Vereadores - Câmara Municipal de Tangamandápio",
  "/mesa-diretora": "Mesa Diretora - Câmara Municipal de Tangamandápio",
  "/legislacao": "Legislação - Câmara Municipal de Tangamandápio",
  "/transparencia": "Transparência - Câmara Municipal de Tangamandápio",
  "/ouvidoria": "Ouvidoria - Câmara Municipal de Tangamandápio"
};

function PaginaNaoEncontrada() {
  return (
    <main className="flex-1">
      <section className="conteiner py-16 text-center">
        <h2 className="titulo-secao">Página não encontrada (404)</h2>
        <p className="subtitulo-secao">
          O endereço acessado não existe no portal da Câmara Municipal de
          Tangamandápio.
        </p>
        <Link to="/" className="botao-primario mt-4 inline-block">
          Voltar para a Página Inicial
        </Link>
      </section>
    </main>
  );
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    document.title =
      TITULOS_ROTAS[location.pathname] ||
      "Página não encontrada - Câmara Municipal de Tangamandápio";
  }, [location.pathname]);

  return (
    <div className="site-wrapper min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/institucional" element={<Institucional />} />
          <Route path="/noticias" element={<Noticias />} />
          <Route path="/vereadores" element={<Vereadores />} />
          <Route path="/mesa-diretora" element={<MesaDiretora />} />
          <Route path="/legislacao" element={<Legislacao />} />
          <Route path="/transparencia" element={<Transparencia />} />
          <Route path="/ouvidoria" element={<Ouvidoria />} />
          <Route path="*" element={<PaginaNaoEncontrada />} />
        </Routes>
      </div>
      <Footer />
      <CookieBanner />
      <VoltarTopo />
    </div>
  );
}
