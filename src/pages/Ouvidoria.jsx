import { useState } from "react";
import { Link } from "react-router-dom";
import { getCookie, setCookie } from "../utils/cookies";
import { storage } from "../utils/storage";

const ASSUNTOS_VALIDOS = ["Sugestão", "Reclamação", "Elogio", "Informação"];
const LIMITE_CARACTERES = 500;

export default function Ouvidoria() {
  const [nome, setNome] = useState(() => storage.getLocal("nomeUsuario", ""));
  const [email, setEmail] = useState(() =>
    storage.getLocal("emailUsuario", "")
  );
  const [assunto, setAssunto] = useState(() => {
    const salvo = getCookie("ultimoAssunto");
    return ASSUNTOS_VALIDOS.includes(salvo) ? salvo : "Sugestão";
  });
  const [mensagem, setMensagem] = useState(() =>
    storage.getSession("rascunhoMensagem", "")
  );
  const [dica, setDica] = useState("");
  const [statusEnvio, setStatusEnvio] = useState({ texto: "", tipo: "" });
  const [manifestacoes, setManifestacoes] = useState(() =>
    storage.getLocal("manifestacoes", [])
  );

  const handleMensagemChange = (val) => {
    const limitada = val.slice(0, LIMITE_CARACTERES);
    setMensagem(limitada);
    storage.setSession("rascunhoMensagem", limitada);
  };

  const handleLimpar = () => {
    setNome("");
    setEmail("");
    setAssunto("Sugestão");
    setMensagem("");
    setDica("");
    setStatusEnvio({ texto: "", tipo: "" });
    storage.removeSession("rascunhoMensagem");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nomeLimpo = nome.trim();
    const emailLimpo = email.trim();
    const mensagemLimpa = mensagem.trim();

    if (!nomeLimpo || !emailLimpo || !mensagemLimpa) {
      setStatusEnvio({
        texto:
          "Por favor, preencha todos os campos obrigatórios sem deixar apenas espaços.",
        tipo: "erro"
      });
      return;
    }

    const nova = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      nome: nomeLimpo,
      email: emailLimpo,
      assunto,
      mensagem: mensagemLimpa,
      data: new Date().toLocaleDateString("pt-BR")
    };

    const atualizadas = [nova, ...manifestacoes];
    setManifestacoes(atualizadas);
    storage.setLocal("manifestacoes", atualizadas);
    storage.setLocal("nomeUsuario", nomeLimpo);
    storage.setLocal("emailUsuario", emailLimpo);
    setCookie("ultimoAssunto", assunto, 30);
    storage.removeSession("rascunhoMensagem");

    setNome(nomeLimpo);
    setEmail(emailLimpo);
    setStatusEnvio({
      texto: "Manifestação protocolada com sucesso!",
      tipo: "sucesso"
    });
    setMensagem("");
  };

  const handleRemover = (id) => {
    const atualizadas = manifestacoes.filter((m) => m.id !== id);
    setManifestacoes(atualizadas);
    storage.setLocal("manifestacoes", atualizadas);
  };

  return (
    <main>
      <nav
        className="caminho-navegacao conteiner"
        aria-label="Navegação estrutural"
      >
        <Link to="/">Início</Link> / <span>Ouvidoria</span>
      </nav>

      <section
        className="secao-ouvidoria conteiner"
        aria-labelledby="titulo-ouvidoria"
      >
        <h2 id="titulo-ouvidoria" className="titulo-secao">
          Ouvidoria
        </h2>
        <p className="subtitulo-secao">
          Envie sua sugestão, reclamação, elogio ou pedido de informação para a
          Câmara Municipal
        </p>

        <form
          id="formulario-ouvidoria"
          className="formulario-ouvidoria"
          onSubmit={handleSubmit}
        >
          <p id="dica" className="dica min-h-[1.25rem]" aria-live="polite">
            {dica}
          </p>

          <p
            id="status-envio"
            aria-live="polite"
            className={
              statusEnvio.texto
                ? `mensagem-formulario ${statusEnvio.tipo} p-3 rounded-md mb-2 ${
                    statusEnvio.tipo === "erro"
                      ? "bg-red-50 border border-red-200"
                      : "bg-emerald-50 border border-emerald-200"
                  }`
                : ""
            }
          >
            {statusEnvio.texto}
          </p>

          <label htmlFor="nome">Nome *</label>
          <input
            id="nome"
            type="text"
            name="nome"
            placeholder="Ex.: Maria da Silva"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            onFocus={() =>
              setDica("Informe seu nome completo para registro do protocolo.")
            }
            onBlur={() => setDica("")}
            required
          />

          <label htmlFor="email">E-mail *</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="seunome@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() =>
              setDica("Informe um e-mail válido para receber a resposta.")
            }
            onBlur={() => setDica("")}
            required
          />

          <label htmlFor="assunto">Assunto</label>
          <select
            id="assunto"
            name="assunto"
            value={assunto}
            onChange={(e) => setAssunto(e.target.value)}
            onFocus={() =>
              setDica(
                "Escolha a categoria que melhor descreve sua manifestação."
              )
            }
            onBlur={() => setDica("")}
          >
            <option value="Sugestão">Sugestão</option>
            <option value="Reclamação">Reclamação</option>
            <option value="Elogio">Elogio</option>
            <option value="Informação">Pedido de Informação (e-SIC)</option>
          </select>

          <label htmlFor="mensagem">Mensagem *</label>
          <textarea
            id="mensagem"
            name="mensagem"
            rows="5"
            maxLength={LIMITE_CARACTERES}
            placeholder="Descreva detalhadamente sua manifestação..."
            value={mensagem}
            onChange={(e) => handleMensagemChange(e.target.value)}
            onFocus={() =>
              setDica(
                "Evite a fadiga: seja claro e objetivo em sua solicitação."
              )
            }
            onBlur={() => setDica("")}
            required
          />
          <p id="contador-caracteres" className="contador-caracteres">
            {mensagem.length}/{LIMITE_CARACTERES} caracteres (rascunho salvo
            automaticamente nesta sessão)
          </p>

          <div className="botoes-formulario">
            <button
              id="enviar-formulario"
              className="botao-primario"
              type="submit"
            >
              Enviar Manifestação
            </button>
            <button
              id="limpar-formulario"
              className="botao-secundario"
              type="button"
              onClick={handleLimpar}
            >
              Limpar
            </button>
          </div>
        </form>

        <section className="secao-manifestacoes">
          <h3 className="text-xl font-bold">Manifestações Registradas</h3>
          {manifestacoes.length === 0 ? (
            <p id="sem-manifestacoes" className="text-gray-600 italic mt-3">
              Nenhuma manifestação registrada até o momento.
            </p>
          ) : (
            <ul
              id="lista-manifestacoes"
              className="lista-manifestacoes mt-4 space-y-3"
            >
              {manifestacoes.map((m) => (
                <li key={m.id} className="shadow-sm">
                  <div>
                    <h4 className="font-bold text-camara-azul">
                      {m.assunto} — {m.nome}
                    </h4>
                    <p className="text-xs text-gray-600">
                      Protocolado em {m.data} ({m.email})
                    </p>
                    <p className="mt-1 text-sm text-gray-800">{m.mensagem}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemover(m.id)}
                    className="botao-remover shrink-0 hover:bg-red-800 transition-colors"
                  >
                    Excluir
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </section>
    </main>
  );
}
