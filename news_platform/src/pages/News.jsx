import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import useNews from "../hooks/useNews";
import NewsCard from "../components/NewsCard";
import Pagination from "../components/Pagination";

export default function News({ country = "us", category = "general" }) {
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const queryParam = params.get("q") || "";

    const [q, setQ] = useState(queryParam);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [sort, setSort] = useState("newest"); // newest | oldest | az
    const [source, setSource] = useState("");

    const { articles, total, error, sources } = useNews({ country, category, q, page, pageSize });

    // Update q whenever URL changes
    useEffect(() => {
        setQ(queryParam);
        setPage(1); // reset page when search changes
    }, [queryParam]);

    // reset page when category changes
    useEffect(() => setPage(1), [category]);

    // derived filters/sort on current page
    const visible = useMemo(() => {
        let arr = [...articles];
        if (source) arr = arr.filter(a => a.source?.name === source);

        if (sort === "newest") arr.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
        else if (sort === "oldest") arr.sort((a, b) => new Date(a.publishedAt) - new Date(b.publishedAt));
        else if (sort === "az") arr.sort((a, b) => (a.title || "").localeCompare(b.title || ""));

        return arr;
    }, [articles, source, sort]);

    return (
        <div className="bg-gray-200 dark:bg-gray-800 py-24 px-4 md:px-0 min-h-screen">
            <div className="max-w-7xl mx-auto flex flex-col gap-6">
                {error && <div className="text-red-600">{error}</div>}

                {/* Sort & Filter Bar */}
                <div className="flex items-center justify-between mb-4 gap-4">
                    <div>
                        <label className="mr-2 font-medium text-gray-700 dark:text-gray-200">Sort:</label>
                        <select
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            className="px-2 py-1 rounded-md outline-none"
                        >
                            <option value="newest">Newest</option>
                            <option value="oldest">Oldest</option>
                            <option value="az">A → Z</option>
                        </select>
                    </div>

                    {sources.length > 0 && (
                        <div>
                            <label className="mr-2 font-medium text-gray-700 dark:text-gray-200">Source:</label>
                            <select
                                value={source}
                                onChange={(e) => setSource(e.target.value)}
                                className="px-2 py-1 rounded-md outline-none"
                            >
                                <option value="">All</option>
                                {sources.map((s) => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-7">
                    {visible.map((article, idx) => (
                        <NewsCard key={idx} article={article} />
                    ))}
                </div>

                <Pagination page={page} setPage={setPage} total={total} pageSize={pageSize} />
            </div>
        </div>
    );
}
