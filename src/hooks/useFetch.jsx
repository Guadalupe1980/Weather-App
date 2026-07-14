import { useEffect, useState } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return; // Si no existe una URL, no se realiza ninguna petición

     // Permite cancelar la petición anterior
    const controller = new AbortController();

    async function bringData() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(url, {
          signal: controller.signal,
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message ||
              "No se pudo obtener la información",
          );
        }

        setData(result);
      } catch (error) {
        if (error.name === "AbortError") return;

        setError(error.message);
        setData(null); // Limpia los datos anteriores

      } finally {
        if (!controller.signal.aborted) { // Termina el estado de carga
          setLoading(false);
        }
      }
    }

    bringData();

    return () => {
      controller.abort(); // Cancela la petición anterior cuando cambia la URL
    };
  }, [url]);

  return { data, loading, error };
}

export default useFetch;