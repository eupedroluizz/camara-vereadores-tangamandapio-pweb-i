import { useState, useEffect } from "react";

export default function VoltarTopo() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const monitorarScroll = () => {
      setVisivel(window.scrollY > 300);
    };

    monitorarScroll();
    window.addEventListener("scroll", monitorarScroll, { passive: true });
    return () => window.removeEventListener("scroll", monitorarScroll);
  }, []);

  const voltarAoTopo = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <a
      id="voltar-topo"
      className={`voltar-topo z-40 shadow-lg transition-colors ${visivel ? "visivel" : ""}`}
      href="#topo"
      aria-label="Voltar ao topo da página"
      onClick={voltarAoTopo}
    >
      &uarr;
    </a>
  );
}
