import { useState, useEffect } from 'react';
// Ejercicio 14 (hook)
export function useFetch<T>(url: string) {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<boolean>(false);
    useEffect(() => {
        let isMounted = true;
        const fetchData = async () => {
            setLoading(true);
            setError(false);
            try {
                const res = await fetch(url);
                if (!res.ok) {
                    throw new Error();
                }
                const d = await res.json();
                if (isMounted) {
                    setData(d);
                    setLoading(false);
                }
            } catch {
                if (isMounted) {
                    setError(true);
                    setLoading(false);
                }
            }
        };
        fetchData();
        return () => { 
            isMounted = false; 
        };
    }, [url]);
    return { data, loading, error };
}
