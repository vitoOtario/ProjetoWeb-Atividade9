import { useState } from "react";

// Implemente useLocalStorage<T>(chave, valorInicial)
// ✓ useState com lazy initializer lendo localStorage
// ✓ Função de set que persiste ao mesmo tempo
// ✓ Suporte a setter funcional: setValor(prev => ...)
// ✓ Retorno 'as const' para tipagem correta

export function useLocalStorage<T>(chave: string, valorInicial: T) {
 
  const [valor, setValor] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(chave);
      return item ? (JSON.parse(item) as T) : valorInicial;
    } catch {
      return valorInicial;
    }
  });

  
  const setValorEPersistir = (novoValor: T | ((prev: T) => T)) => {
    setValor((prev) => {
      const valorFinal = novoValor instanceof Function ? novoValor(prev) : novoValor;
      window.localStorage.setItem(chave, JSON.stringify(valorFinal));
      return valorFinal;
    });
  };

  return [valor, setValorEPersistir] as const;
}