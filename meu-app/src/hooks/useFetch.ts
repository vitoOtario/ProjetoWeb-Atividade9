import { useEffect, useState } from "react";

// Implemente useFetch<T>(url: string) com:
// ✓ useState para dados, loading e erro
// ✓ useEffect com AbortController
// ✓ Verificação de res.ok antes de .json()
// ✓ try/catch/finally correto
// ✓ Cleanup: return () => controller.abort()

export function useFetch<T>(url: string) {
  // MISSÃO: implemente os estados e o useEffect
  const [loading, setLoading] = useState<boolean>(false);
  const [dados, setDados] = useState<string>("");
  const [erro, setErro] = useState<string>("");

  useEffect(() => {
    const controller: AbortController = new AbortController;
    setLoading(true)

    try {
        async function buscar(g: string) {
            const resposta = await fetch(url, {signal: controller.signal});
            if(!resposta.ok){
                console.log("Não respondendo")
                controller.abort();
            }
            const Dados = await resposta.json;
            console.log(Dados);

            return () => controller.abort();
        }
    
  } catch (error) {
        throw new Error("Erro de Busca");
    
  }finally{
    setLoading(false);
  }
   
  },[])

  


  return { dados, loading, erro };
}