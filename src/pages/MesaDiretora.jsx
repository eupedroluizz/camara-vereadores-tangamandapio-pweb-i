import { useState } from "react";
import { Link } from "react-router-dom";

const dadosMesa = [
  {
    id: "girafales-mesa",
    nome: "Professor Girafales",
    cargo: "Presidente",
    partido: "Partido da Educação (PE)",
    foto: "/assets/img/professor_girafales.png",
    atribuicoes:
      "Preside as sessões plenárias, promulga resoluções, representa o poder legislativo em juízo e fora dele e coordena os trabalhos parlamentares."
  },
  {
    id: "barriga-mesa",
    nome: "Seu Barriga",
    cargo: "Vice-presidente",
    partido: "Partido dos Proprietários da Vila (PPV)",
    foto: "/assets/img/seu_barriga.jpg",
    atribuicoes:
      "Substitui o Presidente em suas ausências ou impedimentos e supervisiona a gestão administrativa e patrimonial da Câmara."
  },
  {
    id: "jaiminho-mesa",
    nome: "Jaiminho, O Carteiro",
    cargo: "1º Secretário",
    partido: "Partido da Fadiga Zero (PFZ)",
    foto: "/assets/img/jaiminho.jpeg",
    atribuicoes:
      "Responsável pelas atas das sessões, contagem das votações, verificação de quórum e guarda dos arquivos oficiais."
  },
  {
    id: "madruga-mesa",
    nome: "Seu Madruga",
    cargo: "2º Secretário",
    partido: "Partido do Trabalhador Autônomo (PTA)",
    foto: "/assets/img/seu_madruga.png",
    atribuicoes:
      "Auxilia o 1º Secretário e fiscaliza o recebimento de requerimentos, ofícios e correspondências dos munícipes."
  }
];

export default function MesaDiretora() {
  const [filtroCargo, setFiltroCargo] = useState("todos");
  const [expandidos, setExpandidos] = useState({});

  const membrosFiltrados = dadosMesa.filter((membro) => {
    if (filtroCargo === "todos") return true;
    return membro.cargo === filtroCargo;
  });

  const toggleAtribuicoes = (id) => {
    setExpandidos((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <main>
      <nav
        className="caminho-navegacao conteiner"
        aria-label="Navegação estrutural"
      >
        <Link to="/">Início</Link> / <span>Mesa Diretora</span>
      </nav>

      <section className="conteiner" aria-labelledby="titulo-mesa">
        <h2 id="titulo-mesa" className="titulo-secao">
          Mesa Diretora (Biênio 2025-2026)
        </h2>
        <p className="subtitulo-secao">
          Órgão responsável pela condução dos trabalhos legislativos e da gestão
          administrativa
        </p>

        <div className="filtro">
          <label htmlFor="filtro-cargo">Filtrar por cargo</label>
          <select
            id="filtro-cargo"
            value={filtroCargo}
            onChange={(e) => setFiltroCargo(e.target.value)}
          >
            <option value="todos">Todos os cargos</option>
            <option value="Presidente">Presidente</option>
            <option value="Vice-presidente">Vice-presidente</option>
            <option value="1º Secretário">1º Secretário</option>
            <option value="2º Secretário">2º Secretário</option>
          </select>
        </div>

        <p id="contador-mesa" className="contador" aria-live="polite">
          Mostrando {membrosFiltrados.length} de {dadosMesa.length} membros da
          mesa
        </p>

        <div className="grade-vereadores mt-6">
          {membrosFiltrados.map((m) => {
            const isExp = !!expandidos[m.id];
            return (
              <article key={m.id} className="cartao-vereador">
                <img
                  className="img-responsiva"
                  src={m.foto}
                  alt={`Foto do ${m.cargo} ${m.nome}`}
                />
                <div className="info-vereador">
                  <h3>{m.nome}</h3>
                  <p className="text-sm font-semibold text-camara-principal mb-1">
                    {m.cargo}
                  </p>
                  <p className="partido-vereador">{m.partido}</p>

                  <button
                    type="button"
                    className="botao-primario mt-2"
                    aria-expanded={isExp}
                    onClick={() => toggleAtribuicoes(m.id)}
                  >
                    {isExp ? "Ocultar Atribuições" : "Ver Atribuições"}
                  </button>

                  {isExp && (
                    <div className="detalhes-vereador aberto text-left">
                      <p className="text-sm text-gray-700">
                        <strong>Atribuições:</strong> {m.atribuicoes}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section
        className="secao-numeros fundo-claro"
        aria-labelledby="titulo-competencias"
      >
        <div className="conteiner">
          <h2 id="titulo-competencias" className="titulo-secao">
            Competências Regimentais
          </h2>
          <p className="subtitulo-secao">
            Principais responsabilidades institucionais da Mesa Diretora
          </p>

          <div className="grade-duas-colunas">
            <article className="cartao-bloco">
              <h3>Função Legislativa</h3>
              <p className="text-gray-700">
                Dirigir os trabalhos em plenário, organizar a pauta das sessões
                ordinárias e extraordinárias, assegurar o cumprimento do
                Regimento Interno e promulgar emendas à Lei Orgânica Municipal.
              </p>
            </article>

            <article className="cartao-bloco">
              <h3>Função Administrativa</h3>
              <p className="text-gray-700">
                Gerir o orçamento interno da Casa Legislativa, coordenar os
                serviços de secretaria, patrimônio, compras e recursos humanos,
                garantindo transparência e eficiência no atendimento ao cidadão.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
