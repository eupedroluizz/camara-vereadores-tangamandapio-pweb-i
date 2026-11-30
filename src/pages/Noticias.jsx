import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getCookie, setCookie } from "../utils/cookies";
import { storage } from "../utils/storage";

const CATEGORIAS_VALIDAS = [
  "todas",
  "Notícias do Legislativo",
  "Infraestrutura",
  "Educação"
];

export default function Noticias() {
  const [noticias, setNoticias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const [categoria, setCategoria] = useState(() => {
    const salva = storage.getSession("filtroCategoria", "todas");
    return CATEGORIAS_VALIDAS.includes(salva) ? salva : "todas";
  });
  const [expandidas, setExpandidas] = useState({});
  const [noticiasLidas, setNoticiasLidas] = useState(() => {
    const salvas = storage.getLocal("noticiasLidas", "");
    return salvas ? salvas.split(",").filter(Boolean) : [];
  });
  const [ultimaNoticiaId, setUltimaNoticiaId] = useState(
    () => getCookie("ultimaNoticia") || ""
  );

  useEffect(() => {
    const controller = new AbortController();

    async function carregarNoticias() {
      try {
        setCarregando(true);
        setErro(null);
        const res = await fetch("/data/noticias.json", {
          signal: controller.signal
        });
        if (!res.ok) {
          throw new Error(`Erro HTTP status ${res.status}`);
        }
        const data = await res.json();
        setNoticias(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error("Erro ao carregar notícias:", err);
        setErro("Não foi possível carregar as notícias municipais.");
      } finally {
        if (!controller.signal.aborted) {
          setCarregando(false);
        }
      }
    }
    carregarNoticias();

    return () => controller.abort();
  }, []);

  const handleCategoriaChange = (novaCat) => {
    setCategoria(novaCat);
    storage.setSession("filtroCategoria", novaCat);
  };

  const toggleExpandir = (noticia) => {
    const id = noticia.id;
    const jaExpandido = !!expandidas[id];

    if (!jaExpandido) {
      if (!noticiasLidas.includes(id)) {
        const novasLidas = [...noticiasLidas, id];
        setNoticiasLidas(novasLidas);
        storage.setLocal("noticiasLidas", novasLidas.join(","));
      }
      setCookie("ultimaNoticia", id, 30);
      setUltimaNoticiaId(id);
    }

    setExpandidas((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const noticiasFiltradas = noticias.filter((noticia) => {
    if (categoria === "todas") return true;
    return noticia.categoria === categoria;
  });

  const ultimaNoticiaObj = noticias.find((n) => n.id === ultimaNoticiaId);

  return (
    <main>
      <nav
        className="caminho-navegacao conteiner"
        aria-label="Navegação estrutural"
      >
        <Link to="/">Início</Link> / <span>Notícias</span>
      </nav>

      <section
        className="secao-noticias conteiner"
        aria-labelledby="titulo-noticias"
      >
        <h2 id="titulo-noticias" className="titulo-secao">
          Notícias
        </h2>
        <p className="subtitulo-secao">
          Acompanhe tudo o que acontece na Câmara Municipal de Tangamandápio
        </p>

        {ultimaNoticiaObj && (
          <p
            id="ultima-noticia"
            className="text-center text-sm bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-md py-2 px-4 max-w-2xl mx-auto mb-4"
          >
            Última notícia lida: <strong>{ultimaNoticiaObj.titulo}</strong>
          </p>
        )}

        <div className="filtro">
          <label htmlFor="filtro-categoria">Filtrar por categoria</label>
          <select
            id="filtro-categoria"
            value={categoria}
            onChange={(e) => handleCategoriaChange(e.target.value)}
          >
            <option value="todas">Todas as categorias</option>
            <option value="Notícias do Legislativo">
              Notícias do Legislativo
            </option>
            <option value="Infraestrutura">Infraestrutura</option>
            <option value="Educação">Educação</option>
          </select>
        </div>

        {carregando && (
          <p className="contador text-emerald-700 font-bold">
            Carregando notícias da Câmara...
          </p>
        )}

        {erro && <p className="contador text-red-700 font-semibold">{erro}</p>}

        {!carregando && !erro && (
          <>
            <p id="contador-noticias" className="contador" aria-live="polite">
              Mostrando {noticiasFiltradas.length} de {noticias.length} notícias
            </p>

            {noticiasFiltradas.length === 0 ? (
              <p className="text-center text-gray-600 italic py-6">
                Nenhuma notícia encontrada nessa categoria.
              </p>
            ) : (
              <div className="grade-noticias mt-6">
                {noticiasFiltradas.map((noticia) => {
                  const isExp = !!expandidas[noticia.id];
                  const isLida = noticiasLidas.includes(noticia.id);

                  return (
                    <article key={noticia.id} className="cartao-noticia">
                      <img
                        className="imagem-noticia img-responsiva"
                        src={noticia.imagem}
                        alt={noticia.descricaoImagem}
                      />
                      <div className="conteudo-noticia">
                        <div className="flex justify-between items-center gap-2 flex-wrap">
                          <div>
                            <span className="data-noticia">{noticia.data}</span>{" "}
                            |{" "}
                            <span className="categoria-noticia">
                              {noticia.categoria}
                            </span>
                          </div>
                          {isLida && (
                            <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                              ✓ Lida
                            </span>
                          )}
                        </div>
                        <h3>{noticia.titulo}</h3>
                        <p className="text-gray-700">{noticia.resumo}</p>

                        <button
                          type="button"
                          className="botao-secundario mt-3"
                          aria-expanded={isExp}
                          onClick={() => toggleExpandir(noticia)}
                        >
                          {isExp ? "Mostrar Menos" : "Leia Mais"}
                        </button>

                        {isExp && (
                          <div className="mt-3 border-t border-dashed border-gray-300 pt-3">
                            <p className="text-gray-800">{noticia.texto}</p>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
