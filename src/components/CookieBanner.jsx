import { useState } from "react";
import { getCookie, setCookie } from "../utils/cookies";

export default function CookieBanner() {
  const [visivel, setVisivel] = useState(() => !getCookie("aceitouCookies"));

  const handleAceitar = () => {
    setCookie("aceitouCookies", "true", 365);
    setCookie("ultimaVisita", new Date().toLocaleDateString("pt-BR"), 365);
    setVisivel(false);
  };

  if (!visivel) return null;

  return (
    <div
      id="aviso-cookies"
      role="region"
      aria-label="Aviso de privacidade e cookies"
      className="aviso-cookies visivel z-50 shadow-2xl border-t border-emerald-800 px-6 py-4"
    >
      <p className="text-sm text-gray-100 max-w-2xl">
        Este site utiliza cookies para guardar informações sobre a sua visita e
        melhorar sua experiência conforme a LGPD.
      </p>
      <button
        id="aceitar-cookies"
        className="botao-primario hover:bg-camara-escuro transition-colors"
        type="button"
        onClick={handleAceitar}
      >
        Aceitar
      </button>
    </div>
  );
}
