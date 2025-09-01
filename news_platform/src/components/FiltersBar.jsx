import { useMemo } from "react";
import { SortAsc, SortDesc } from "lucide-react";

export default function FiltersBar({
    q, setQ,
    source, setSource,
    sources,
    sort, setSort,
    pageSize, setPageSize,
}) {
    const sortLabel = useMemo(() => sort === "newest" ? "Newest" : sort === "oldest" ? "Oldest" : "A–Z", [sort]);

    return (
        <div className="bg-white dark:bg-gray-900 rounded-xl p-3 md:p-4 shadow flex flex-col md:flex-row md:items-center gap-3">
            <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search in this category…"
                className="flex-1 border rounded-lg px-3 py-2 dark:bg-gray-800 dark:text-gray-100"
            />
            <select value={source} onChange={(e) => setSource(e.target.value)}
                className="border rounded-lg px-3 py-2 dark:bg-gray-800 dark:text-gray-100">
                <option value="">All sources</option>
                {sources.map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            <button
                onClick={() => setSort(s => s === "newest" ? "oldest" : s === "oldest" ? "az" : "newest")}
                className="border rounded-lg px-3 py-2 dark:bg-gray-800 dark:text-gray-100 flex items-center gap-2"
                title="Toggle sort"
            >
                {sort === "newest" ? <SortDesc className="w-4 h-4" /> : sort === "oldest" ? <SortAsc className="w-4 h-4" /> : "A–Z"}
                <span>{sortLabel}</span>
            </button>

            <select value={pageSize} onChange={(e) => setPageSize(+e.target.value)}
                className="border rounded-lg px-3 py-2 dark:bg-gray-800 dark:text-gray-100">
                {[10, 20, 30].map(n => <option key={n} value={n}>{n}/page</option>)}
            </select>
        </div>
    );
}
