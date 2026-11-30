import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";

export default function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuAberto(false);
  }, [location.pathname]);

  const fecharMenu = () => setMenuAberto(false);

  return (
    <nav className="navegacao-principal" aria-label="Navegação principal">
      <button
        id="botao-menu"
        className="botao-menu"
        type="button"
        aria-expanded={menuAberto}
        aria-controls="lista-navegacao"
        onClick={() => setMenuAberto((prev) => !prev)}
      >
        {menuAberto ? "Fechar Menu" : "Menu"}
      </button>
      <ul
        id="lista-navegacao"
        className={`lista-navegacao conteiner ${menuAberto ? "aberto" : ""}`}
      >
        <li>
          <NavLink to="/" end onClick={fecharMenu}>
            Início
          </NavLink>
        </li>
        <li>
          <NavLink to="/institucional" onClick={fecharMenu}>
            Institucional
          </NavLink>
        </li>
        <li>
          <NavLink to="/noticias" onClick={fecharMenu}>
            Notícias
          </NavLink>
        </li>
        <li>
          <NavLink to="/vereadores" onClick={fecharMenu}>
            Vereadores
          </NavLink>
        </li>
        <li>
          <NavLink to="/mesa-diretora" onClick={fecharMenu}>
            Mesa Diretora
          </NavLink>
        </li>
        <li>
          <NavLink to="/legislacao" onClick={fecharMenu}>
            Legislação
          </NavLink>
        </li>
        <li>
          <NavLink to="/transparencia" onClick={fecharMenu}>
            Transparência
          </NavLink>
        </li>
        <li>
          <NavLink to="/ouvidoria" onClick={fecharMenu}>
            Ouvidoria
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
