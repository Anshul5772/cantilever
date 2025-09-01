import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
    const { login } = useAuth();
    const nav = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [err, setErr] = useState("");

    const submit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            nav("/");
        } catch (e) { setErr(e.message); }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-200 dark:bg-gray-800">
            <form onSubmit={submit} className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow w-full max-w-md space-y-3">
                <h1 className="text-white text-2xl font-semibold">Login</h1>
                {err && <div className="text-red-600 text-sm">{err}</div>}
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" type="email"
                    className="w-full border rounded-lg px-3 py-2 dark:bg-gray-800 dark:text-gray-100" />
                <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password"
                    className="w-full border rounded-lg px-3 py-2 dark:bg-gray-800 dark:text-gray-100" />
                <button className="w-full bg-blue-600 text-white rounded-lg px-3 py-2">Login</button>
                <p className="text-white text-sm">No account? <Link to="/register" className="text-blue-600">Register</Link></p>
            </form>
        </div>
    );
}
