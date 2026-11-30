/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  corePlugins: {
    preflight: false
  },
  theme: {
    extend: {
      colors: {
        camara: {
          escuro: "#1b5e20",
          principal: "#2e7d32",
          claro: "#4caf50",
          azul: "#0e2041"
        }
      }
    }
  },
  plugins: []
};
