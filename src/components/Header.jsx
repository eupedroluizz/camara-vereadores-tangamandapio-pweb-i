import { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import { storage } from "../utils/storage";

const normalizarTexto = (texto) =>
  texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export default function Header() {
  const location = useLocation();
  const [termoBusca, setTermoBusca] = useState("");
  const [mensagemBusca, setMensagemBusca] = useState("");
  const [tamanhoFonte, setTamanhoFonte] = useState(() => {
    const salva = storage.getLocal("tamanhoFonte", "16");
    const valor = parseInt(salva, 10);
    if (Number.isNaN(valor)) return 16;
    return Math.min(22, Math.max(12, valor));
  });

  useEffect(() => {
    document.documentElement.style.fontSize = `${tamanhoFonte}px`;
    storage.setLocal("tamanhoFonte", tamanhoFonte.toString());
  }, [tamanhoFonte]);

  const limparDestaques = useCallback(() => {
    document.querySelectorAll(".resultado-busca").forEach((el) => {
      el.classList.remove("resultado-busca");
    });
  }, []);

  useEffect(() => {
    limparDestaques();
    setMensagemBusca("");
    setTermoBusca("");
  }, [location.pathname, limparDestaques]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        limparDestaques();
        setMensagemBusca("");
        setTermoBusca("");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [limparDestaques]);

  const alterarFonte = (delta) => {
    setTamanhoFonte((prev) => Math.min(22, Math.max(12, prev + delta)));
  };

  const handleBusca = (e) => {
    e.preventDefault();
    limparDestaques();

    const termoLimpo = termoBusca.trim();
    if (!termoLimpo) {
      setMensagemBusca("Digite um termo para pesquisar nesta página.");
      return;
    }

    const termoNorm = normalizarTexto(termoLimpo);
    const elementos = document.querySelectorAll(
      "main article, main .cartao-numero, main .tabela-dados tbody tr, main .lista-manifestacoes li"
    );

    let encontrados = 0;
    let primeiroResultado = null;

    elementos.forEach((el) => {
      const textoEl = normalizarTexto(el.textContent || "");
      const img = el.querySelector("img");
      const altImg = img ? normalizarTexto(img.getAttribute("alt") || "") : "";

      if (textoEl.includes(termoNorm) || altImg.includes(termoNorm)) {
        el.classList.add("resultado-busca");
        encontrados += 1;
        if (!primeiroResultado) {
          primeiroResultado = el;
        }
      }
    });

    if (encontrados > 0) {
      setMensagemBusca(
        `${encontrados} resultado${encontrados > 1 ? "s" : ""} encontrado${encontrados > 1 ? "s" : ""} para "${termoLimpo}". (Pressione ESC para limpar)`
      );
      primeiroResultado.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      setMensagemBusca(
        `Nenhum resultado encontrado nesta página para "${termoLimpo}".`
      );
    }
  };

  const handleInputChange = (e) => {
    const novoValor = e.target.value;
    setTermoBusca(novoValor);
    if (!novoValor.trim()) {
      limparDestaques();
      setMensagemBusca("");
    }
  };

  return (
    <header id="topo" className="cabecalho-principal shadow-sm">
      <div className="barra-acessibilidade">
        <div className="conteiner">
          <button
            id="diminuir-fonte"
            type="button"
            aria-label="Diminuir tamanho da fonte"
            disabled={tamanhoFonte <= 12}
            className="disabled:opacity-50"
            onClick={() => alterarFonte(-2)}
          >
            A-
          </button>
          <button
            id="aumentar-fonte"
            type="button"
            aria-label="Aumentar tamanho da fonte"
            disabled={tamanhoFonte >= 22}
            className="disabled:opacity-50"
            onClick={() => alterarFonte(2)}
          >
            A+
          </button>
        </div>
      </div>

      <div className="barra-topo conteiner">
        <div className="logomarca">
          <div className="logomarca-texto">
            <h1>
              <Link to="/" className="hover:opacity-90 transition-opacity">
                Câmara Municipal de Tangamandápio
              </Link>
            </h1>
          </div>
        </div>

        <div className="caixa-busca">
          <form className="formulario-busca" onSubmit={handleBusca}>
            <label className="oculto-visualmente" htmlFor="campo-busca">
              Buscar no portal
            </label>
            <input
              id="campo-busca"
              type="search"
              name="q"
              placeholder="Buscar nesta página..."
              value={termoBusca}
              onChange={handleInputChange}
            />
            <button type="submit" aria-label="Realizar busca">
              <img
                className="icone-lupa"
                src="/assets/img/lupa.png"
                width="23"
                height="23"
                alt="Ícone de Lupa"
              />
            </button>
          </form>
        </div>
      </div>

      <Navbar />
      <p
        id="mensagem-busca"
        className={`mensagem-busca ${mensagemBusca ? "py-2 px-4 bg-emerald-50 border-b border-emerald-200" : ""}`}
        aria-live="polite"
      >
        {mensagemBusca}
      </p>
    </header>
  );
}
