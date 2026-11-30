export const storage = {
  getLocal(chave, padrao = null) {
    try {
      const item = localStorage.getItem(chave);
      if (item === null) return padrao;
      if (typeof padrao === "string") {
        return item;
      }
      try {
        const parsed = JSON.parse(item);
        if (Array.isArray(padrao)) {
          return Array.isArray(parsed) ? parsed : padrao;
        }
        return parsed !== null && parsed !== undefined ? parsed : padrao;
      } catch {
        return Array.isArray(padrao) ? padrao : item;
      }
    } catch {
      return padrao;
    }
  },
  setLocal(chave, valor) {
    try {
      const val = typeof valor === "string" ? valor : JSON.stringify(valor);
      localStorage.setItem(chave, val);
    } catch (e) {
      console.error("Erro ao salvar no localStorage:", e);
    }
  },
  removeLocal(chave) {
    try {
      localStorage.removeItem(chave);
    } catch (e) {
      console.error("Erro ao remover do localStorage:", e);
    }
  },
  getSession(chave, padrao = null) {
    try {
      const val = sessionStorage.getItem(chave);
      return val !== null ? val : padrao;
    } catch {
      return padrao;
    }
  },
  setSession(chave, valor) {
    try {
      sessionStorage.setItem(chave, String(valor));
    } catch (e) {
      console.error("Erro ao salvar no sessionStorage:", e);
    }
  },
  removeSession(chave) {
    try {
      sessionStorage.removeItem(chave);
    } catch (e) {
      console.error("Erro ao remover do sessionStorage:", e);
    }
  }
};
