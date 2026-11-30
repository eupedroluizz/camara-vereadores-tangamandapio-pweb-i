import { useState } from "react";
import { Link } from "react-router-dom";

export default function Institucional() {
  const [historiaAberta, setHistoriaAberta] = useState(false);

  return (
    <main>
      <nav
        className="caminho-navegacao conteiner"
        aria-label="Navegação estrutural"
      >
        <Link to="/">Início</Link> / <span>Institucional</span>
      </nav>

      <section className="conteiner" aria-labelledby="titulo-institucional">
        <h2 id="titulo-institucional" className="titulo-secao">
          Institucional — Tangamandápio
        </h2>
        <p className="subtitulo-secao">
          Conheça os dados gerais, a geografia, a história e a missão da Câmara
          Municipal
        </p>

        <h3 className="titulo-secao text-2xl mt-6">
          Dados Gerais do Município
        </h3>
        <p className="subtitulo-secao">
          Indicadores fundamentais de Tangamandápio
        </p>

        <div className="grade-numeros">
          <div className="cartao-numero shadow-sm">
            <span className="valor-numero">42.000</span>
            <p className="descricao-numero">População estimada (habitantes)</p>
          </div>
          <div className="cartao-numero shadow-sm">
            <span className="valor-numero">150 km²</span>
            <p className="descricao-numero">Área territorial do município</p>
          </div>
          <div className="cartao-numero shadow-sm">
            <span className="valor-numero">01/01/2000</span>
            <p className="descricao-numero">Data de fundação municipal</p>
          </div>
          <div className="cartao-numero shadow-sm">
            <span className="valor-numero">R$ 8.500</span>
            <p className="descricao-numero">PIB per capita médio</p>
          </div>
        </div>
      </section>

      <section
        className="secao-numeros fundo-claro"
        aria-labelledby="titulo-geografia"
      >
        <div className="conteiner">
          <h2 id="titulo-geografia" className="titulo-secao">
            Geografia e Localização
          </h2>
          <p className="subtitulo-secao">
            Aspectos territoriais, climáticos e ambientais
          </p>

          <div className="grade-duas-colunas">
            <article className="cartao-bloco">
              <h3>Localização</h3>
              <ul className="lista-dados">
                <li>
                  <strong>Região:</strong> <span>Vale da Preguiça</span>
                </li>
                <li>
                  <strong>Estado:</strong> <span>Tanga / Fictício</span>
                </li>
                <li>
                  <strong>Microrregião:</strong> <span>Planalto Central</span>
                </li>
                <li>
                  <strong>Distância da Capital:</strong> <span>250 km</span>
                </li>
              </ul>
            </article>

            <article className="cartao-bloco">
              <h3>Clima e Relevo</h3>
              <ul className="lista-dados">
                <li>
                  <strong>Clima:</strong> <span>Ameno e sereno</span>
                </li>
                <li>
                  <strong>Temperatura Média:</strong> <span>22 ºC</span>
                </li>
                <li>
                  <strong>Altitude Média:</strong> <span>150 metros</span>
                </li>
                <li>
                  <strong>Bioma:</strong> <span>Colinas arborizadas</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="conteiner mt-8" aria-labelledby="titulo-historia">
        <h2 id="titulo-historia" className="titulo-secao">
          História e Poder Legislativo
        </h2>
        <p className="subtitulo-secao">
          A trajetória cívica e a representação popular
        </p>

        <article className="cartao-bloco mb-8">
          <h3>Origens de Tangamandápio</h3>
          <p className="text-gray-700">
            Tangamandápio é uma localidade tradicional, cercada por belas
            colinas e habitada por cidadãos pacatos e hospitaleiros. A Câmara
            Municipal é a instituição responsável pelo Poder Legislativo no
            âmbito municipal, zelando sempre pelo bem-estar de todos para evitar
            a fadiga.
          </p>

          <div
            id="texto-historia"
            className={`texto-completo ${historiaAberta ? "aberto" : ""}`}
          >
            <p className="mt-3 text-gray-700">
              Fundada no início do século XX, a vila cresceu em torno do serviço
              de correios e transporte de correspondências, tendo como símbolo
              pioneiro os carteiros que percorriam longas distâncias a pé ou de
              bicicleta. A Câmara Municipal foi instituída para assegurar a
              representação de todas as famílias e trabalhadores locais, criando
              normas que protegem o descanso cívico, o acesso à educação e a boa
              vizinhança.
            </p>
          </div>

          <button
            id="botao-historia"
            className="botao-primario mt-4"
            type="button"
            aria-expanded={historiaAberta}
            onClick={() => setHistoriaAberta((prev) => !prev)}
          >
            {historiaAberta
              ? "Ocultar detalhes da história"
              : "Saiba mais sobre nossa história"}
          </button>
        </article>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <article className="cartao-bloco">
            <h3>Missão</h3>
            <p className="text-gray-700">
              Representar a sociedade de Tangamandápio com integridade e
              transparência, elaborando leis que promovam o desenvolvimento
              social sustentável, com equilíbrio entre deveres cívicos e
              qualidade de vida.
            </p>
          </article>

          <article className="cartao-bloco">
            <h3>Visão</h3>
            <p className="text-gray-700">
              Ser referência legislativa em eficiência, proximidade com a
              população e modernização de seus serviços de atendimento, sem
              burocracias e sem fadiga.
            </p>
          </article>

          <article className="cartao-bloco">
            <h3>Valores</h3>
            <ul className="list-disc pl-5 space-y-1 text-gray-700">
              <li>Transparência irrestrita e respeito à coisa pública</li>
              <li>Compromisso com as demandas da comunidade</li>
              <li>Valorização do servidor e do carteiro municipal</li>
              <li>Eficiência e tranquilidade no atendimento</li>
            </ul>
          </article>
        </div>
      </section>
    </main>
  );
}
