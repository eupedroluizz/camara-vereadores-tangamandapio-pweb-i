import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getCookie, setCookie } from "../utils/cookies";

const normalizar = (str) =>
  str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export default function Legislacao() {
  const [leis, setLeis] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const [tipo, setTipo] = useState("todas");
  const [termoBusca, setTermoBusca] = useState("");
  const [expandidos, setExpandidos] = useState({});
  const [ultimaLei, setUltimaLei] = useState(
    () => getCookie("ultimaLei") || ""
  );

  useEffect(() => {
    const controller = new AbortController();

    async function carregarLeis() {
      try {
        setCarregando(true);
        setErro(null);
        const res = await fetch("/data/legislacao.json", {
          signal: controller.signal
        });
        if (!res.ok) {
          throw new Error(`Erro HTTP status ${res.status}`);
        }
        const data = await res.json();
        setLeis(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error("Erro ao carregar normas:", err);
        setErro("Não foi possível carregar o acervo normativo.");
      } finally {
        if (!controller.signal.aborted) {
          setCarregando(false);
        }
      }
    }
    carregarLeis();

    return () => controller.abort();
  }, []);

  const toggleExpandir = (lei) => {
    const id = lei.id;
    const jaAberto = !!expandidos[id];

    if (!jaAberto) {
      setCookie("ultimaLei", lei.numero, 30);
      setUltimaLei(lei.numero);
    }
    setExpandidos((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const termoLimpo = normalizar(termoBusca.trim());
  const leisFiltradas = leis.filter((lei) => {
    const combinaTipo = tipo === "todas" ? true : lei.tipo === tipo;
    const combinaTexto =
      !termoLimpo ||
      normalizar(lei.titulo).includes(termoLimpo) ||
      normalizar(lei.ementa).includes(termoLimpo) ||
      normalizar(lei.numero).includes(termoLimpo);
    return combinaTipo && combinaTexto;
  });

  return (
    <main>
      <nav
        className="caminho-navegacao conteiner"
        aria-label="Navegação estrutural"
      >
        <Link to="/">Início</Link> / <span>Legislação</span>
      </nav>

      <section className="conteiner" aria-labelledby="titulo-legislacao">
        <h2 id="titulo-legislacao" className="titulo-secao">
          Legislação Municipal
        </h2>
        <p className="subtitulo-secao">
          Pesquise e consulte as normas vigentes em Tangamandápio
        </p>

        {ultimaLei && (
          <p
            id="ultima-lei"
            className="text-center text-sm bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-md py-2 px-4 max-w-xl mx-auto mb-4"
          >
            Última norma consultada: <strong>{ultimaLei}</strong>
          </p>
        )}

        <div className="filtro">
          <label htmlFor="filtro-tipo-lei">Tipo de norma</label>
          <select
            id="filtro-tipo-lei"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
          >
            <option value="todas">Todas as normas</option>
            <option value="Lei Ordinária">Leis Ordinárias</option>
            <option value="Decreto Legislativo">Decretos Legislativos</option>
            <option value="Resolução">Resoluções</option>
          </select>
        </div>

        <div className="filtro mt-4">
          <label htmlFor="busca-lei">Pesquisar por palavra-chave</label>
          <input
            id="busca-lei"
            type="text"
            placeholder="Ex.: fadiga, bicicleta, regimento..."
            className="px-4 py-2 border border-gray-300 rounded-full text-base"
            value={termoBusca}
            onChange={(e) => setTermoBusca(e.target.value)}
          />
        </div>

        {carregando && (
          <p className="contador text-emerald-700 font-bold">
            Carregando acervo normativo da Câmara...
          </p>
        )}

        {erro && <p className="contador text-red-700 font-semibold">{erro}</p>}

        {!carregando && !erro && (
          <>
            <p id="contador-leis" className="contador" aria-live="polite">
              Mostrando {leisFiltradas.length} de {leis.length} normas
            </p>

            {leisFiltradas.length === 0 ? (
              <p className="text-center text-gray-600 italic py-6">
                Nenhuma norma encontrada para os filtros selecionados.
              </p>
            ) : (
              <div className="grade-leis mt-6">
                {leisFiltradas.map((lei) => {
                  const isExp = !!expandidos[lei.id];
                  return (
                    <article key={lei.id} className="cartao-lei">
                      <div className="topo-cartao-lei">
                        <span className="etiqueta-lei">{lei.tipo}</span>
                        <span className="data-lei">{lei.data}</span>
                      </div>
                      <h3>
                        {lei.numero} — {lei.titulo}
                      </h3>
                      <p className="mt-2 text-gray-700">
                        <strong>Ementa:</strong> {lei.ementa}
                      </p>

                      <button
                        type="button"
                        className="botao-secundario mt-4"
                        aria-expanded={isExp}
                        onClick={() => toggleExpandir(lei)}
                      >
                        {isExp ? "Ocultar Artigos" : "Ver Texto Completo"}
                      </button>

                      {isExp && (
                        <div className="detalhes-lei aberto bg-gray-50 p-4 rounded-md">
                          <p className="text-gray-800">
                            <strong>Texto Completo:</strong> {lei.textoCompleto}
                          </p>
                        </div>
                      )}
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
