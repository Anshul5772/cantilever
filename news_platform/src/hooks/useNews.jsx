import { useEffect, useMemo, useState } from "react";
import { getTopHeadlines } from "../services/newsApi";

export default function useNews({ country, category, q, page, pageSize }) {
    const [articles, setArticles] = useState([]);
    const [total, setTotal] = useState(0);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                setError("");
                const data = await getTopHeadlines({ country, category, q, page, pageSize });
                if (!cancelled) {
                    setArticles(data.articles || []);
                    setTotal(data.totalResults || 0);
                }
            } catch (e) {
                if (!cancelled) setError("Failed to fetch news.");
            }
        })();
        return () => { cancelled = true; };
    }, [country, category, q, page, pageSize]);

    // sources list from current page
    const sources = useMemo(
        () => [...new Set(articles.map(a => a.source?.name).filter(Boolean))].sort(),
        [articles]
    );

    return { articles, setArticles, total, sources, error };
}
