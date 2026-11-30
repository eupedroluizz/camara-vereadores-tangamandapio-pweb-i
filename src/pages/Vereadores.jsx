import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { storage } from "../utils/storage";

const normalizar = (str) =>
  str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export default function Vereadores() {
  const [vereadores, setVereadores] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const [busca, setBusca] = useState(() =>
    storage.getSession("filtroVereador", "")
  );
  const [somenteFavoritos, setSomenteFavoritos] = useState(
    () => storage.getSession("somenteFavoritos", "false") === "true"
  );
  const [favoritos, setFavoritos] = useState(() => {
    const salvos = storage.getLocal("favoritosVereadores", "");
    return salvos ? salvos.split(",").filter(Boolean) : [];
  });
  const [expandidos, setExpandidos] = useState({});

  useEffect(() => {
    const controller = new AbortController();

    async function buscarVereadores() {
      try {
        setCarregando(true);
        setErro(null);
        const res = await fetch("/data/vereadores.json", {
          signal: controller.signal
        });
        if (!res.ok) {
          throw new Error(`Erro HTTP status ${res.status}`);
        }
        const data = await res.json();
        setVereadores(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error("Erro ao carregar vereadores:", err);
        setErro("Não foi possível carregar a lista de parlamentares.");
      } finally {
        if (!controller.signal.aborted) {
          setCarregando(false);
        }
      }
    }
    buscarVereadores();

    return () => controller.abort();
  }, []);

  const handleBuscaChange = (val) => {
    setBusca(val);
    storage.setSession("filtroVereador", val);
  };

  const handleFavoritosChange = (val) => {
    setSomenteFavoritos(val);
    storage.setSession("somenteFavoritos", val.toString());
  };

  const toggleFavorito = (id) => {
    const novo = favoritos.includes(id)
      ? favoritos.filter((item) => item !== id)
      : [...favoritos, id];
    setFavoritos(novo);
    storage.setLocal("favoritosVereadores", novo.join(","));
  };

  const toggleExpandir = (id) => {
    setExpandidos((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const termoLimpo = normalizar(busca.trim());
  const vereadoresFiltrados = vereadores.filter((v) => {
    const combinaNome = !termoLimpo || normalizar(v.nome).includes(termoLimpo);
    const combinaFavorito = somenteFavoritos ? favoritos.includes(v.id) : true;
    return combinaNome && combinaFavorito;
  });

  return (
    <main>
      <nav
        className="caminho-navegacao conteiner"
        aria-label="Navegação estrutural"
      >
        <Link to="/">Início</Link> / <span>Vereadores</span>
      </nav>

      <section
        id="vereadores"
        className="secao-vereadores conteiner"
        aria-labelledby="titulo-vereadores"
      >
        <h2 id="titulo-vereadores" className="titulo-secao">
          Vereadores
        </h2>
        <p className="subtitulo-secao">
          Conheça os representantes do poder legislativo de Tangamandápio
        </p>

        <div className="filtro">
          <label htmlFor="filtro-vereador">Pesquisar vereador pelo nome</label>
          <input
            id="filtro-vereador"
            type="text"
            placeholder="Ex.: Madruga"
            value={busca}
            onChange={(e) => handleBuscaChange(e.target.value)}
          />
          <div className="opcao-favoritos mt-2">
            <input
              id="somente-favoritos"
              type="checkbox"
              checked={somenteFavoritos}
              onChange={(e) => handleFavoritosChange(e.target.checked)}
            />
            <label htmlFor="somente-favoritos" className="ml-2 cursor-pointer">
              Mostrar apenas favoritos
            </label>
          </div>
        </div>

        {carregando && (
          <p className="contador text-emerald-700 font-bold">
            Carregando lista de parlamentares...
          </p>
        )}

        {erro && <p className="contador text-red-700 font-semibold">{erro}</p>}

        {!carregando && !erro && (
          <>
            <p id="contador-vereadores" className="contador" aria-live="polite">
              Mostrando {vereadoresFiltrados.length} de {vereadores.length}{" "}
              vereadores
            </p>

            {vereadoresFiltrados.length === 0 ? (
              <p className="text-center text-gray-600 italic py-6">
                Nenhum vereador encontrado com os filtros aplicados.
              </p>
            ) : (
              <div id="grade-vereadores" className="grade-vereadores">
                {vereadoresFiltrados.map((v) => {
                  const isFav = favoritos.includes(v.id);
                  const isExp = !!expandidos[v.id];

                  return (
                    <article key={v.id} className="cartao-vereador" id={v.id}>
                      <img
                        className="img-responsiva"
                        src={v.foto}
                        alt={`Foto do Vereador ${v.nome}`}
                      />
                      <div className="info-vereador">
                        <div className="flex justify-between items-center gap-2">
                          <h3>{v.nome}</h3>
                          <button
                            type="button"
                            className={`botao-favorito ${isFav ? "favorito" : ""}`}
                            aria-label={
                              isFav
                                ? "Remover dos favoritos"
                                : "Adicionar aos favoritos"
                            }
                            aria-pressed={isFav}
                            onClick={() => toggleFavorito(v.id)}
                          >
                            {isFav ? "★" : "☆"}
                          </button>
                        </div>
                        <p className="text-sm font-semibold text-camara-principal mb-1">
                          <strong>Cargo:</strong> {v.cargo}
                        </p>
                        <p className="partido-vereador">
                          <strong>Partido:</strong> {v.partido}
                        </p>

                        <button
                          type="button"
                          className="botao-primario mt-2"
                          onClick={() => toggleExpandir(v.id)}
                          aria-expanded={isExp}
                        >
                          {isExp ? "Ocultar Perfil" : "Ver Perfil"}
                        </button>

                        {isExp && (
                          <div className="detalhes-vereador aberto text-left space-y-1">
                            <p>
                              <strong>E-mail:</strong> {v.email}
                            </p>
                            <p>
                              <strong>Telefone:</strong> {v.telefone}
                            </p>
                            <p className="mt-2 text-gray-700">{v.biografia}</p>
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
