export default function Pagination({ page, setPage, total, pageSize }) {
    const pages = Math.max(1, Math.ceil(total / pageSize));
    return (
        <div className="flex items-center justify-center gap-2 mt-6 text-white">
            <button onClick={() => setPage(1)} disabled={page === 1}
                className="text-white px-3 py-1 rounded border disabled:opacity-50">« First</button>
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="text-white px-3 py-1 rounded border disabled:opacity-50">‹ Prev</button>
            <span className="text-sm px-2">Page {page} of {pages}</span>
            <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages}
                className="text-white px-3 py-1 rounded border disabled:opacity-50">Next ›</button>
            <button onClick={() => setPage(pages)} disabled={page === pages}
                className="text-white px-3 py-1 rounded border disabled:opacity-50">Last »</button>
        </div>
    );
}
