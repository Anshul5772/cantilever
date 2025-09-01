import { Menu, Search, X } from "lucide-react";
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = ["Business", "Entertainment", "General", "Health", "Science", "Sports", "Technology"];

export default function Navbar() {
    const { user, logout } = useAuth();
    const [open, setOpen] = useState(false);
    const [navSearch, setNavSearch] = useState("");
    const navigate = useNavigate();
    const location = useLocation();

    // Sync input with URL query param
    React.useEffect(() => {
        const params = new URLSearchParams(location.search);
        setNavSearch(params.get("q") || "");
    }, [location.search]);

    const handleNavSearch = (e) => {
        const v = e.target.value;
        setNavSearch(v);
        navigate(`/?q=${encodeURIComponent(v)}`);
    };

    return (
        <div className="fixed w-full bg-white dark:bg-blue-900 z-10 shadow-md">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                <Link to={"/"}>
                    <div className="md:text-2xl text-lg font-bold text-blue-600 dark:text-gray-100 cursor-pointer">
                        NewZera
                    </div>
                </Link>

                <div className="hidden md:flex space-x-6">
                    {links.map((link) => (
                        <Link to={`/${link.toLowerCase()}`} key={link}
                            className="text-gray-700 dark:text-gray-200 dark:hover:text-white hover:text-blue-600 transition">
                            {link}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center justify-center gap-4">
                    <div className="relative bg-gray-200 p-2 rounded-lg">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <input
                            value={navSearch}
                            onChange={handleNavSearch}
                            type="text"
                            placeholder="Search news..."
                            className="md:pl-10 pl-7 w-30 md:w-64 outline-none focus:outline-none bg-transparent"
                        />
                    </div>

                    {user ? (
                        <button onClick={logout}
                            className="bg-gray-200 dark:bg-blue-500 dark:text-gray-200 px-3 py-2 rounded-lg">Logout</button>
                    ) : (
                        <Link to="/login"
                            className="bg-gray-200 dark:bg-blue-500 dark:text-gray-200 px-3 py-2 rounded-lg">Login</Link>
                    )}

                    <button onClick={() => setOpen(o => !o)} className="md:hidden dark:text-gray-200">
                        {open ? <X size={25} /> : <Menu size={25} />}
                    </button>
                </div>
            </div>

            {open && (
                <div className="md:hidden px-4 pb-4">
                    {links.map((link) => (
                        <Link key={link} to={`/${link.toLowerCase()}`} onClick={() => setOpen(false)}
                            className="block py-2 text-gray-700 dark:text-gray-200 dark:hover:text-white hover:text-blue-600 transition">
                            {link}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
