import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { db } from "../services/firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import NewsCard from "../components/NewsCard";

export default function Saved() {
    const { user } = useAuth();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        (async () => {
            const qy = query(collection(db, "users", user.uid, "bookmarks"), orderBy("savedAt", "desc"));
            const snap = await getDocs(qy);
            setItems(snap.docs.map(d => d.data()));
            setLoading(false);
        })();
    }, [user]);

    if (loading) return null;

    return (
        <div className="bg-gray-200 dark:bg-gray-800 py-24 px-4 md:px-0 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-2xl font-semibold mb-6">Saved Articles</h1>
                {items.length === 0 ? <p>No saved articles yet.</p> :
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-7">
                        {items.map((a, i) => <NewsCard key={i} article={a} />)}
                    </div>
                }
            </div>
        </div>
    );
}
