import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
    const { register } = useAuth();
    const nav = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [err, setErr] = useState("");

    const submit = async (e) => {
        e.preventDefault();
        try {
            await register(name, email, password);
            nav("/");
        } catch (e) { setErr(e.message); }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-200 dark:bg-gray-800">
            <form onSubmit={submit} className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow w-full max-w-md space-y-3">
                <h1 className="text-white text-2xl font-semibold">Create account</h1>
                {err && <div className="text-red-600 text-sm">{err}</div>}
                <input value={name} onChange={e => setName(e.target.value)} placeholder="Name"
                    className="w-full border rounded-lg px-3 py-2 dark:bg-gray-800 dark:text-gray-100" />
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" type="email"
                    className="w-full border rounded-lg px-3 py-2 dark:bg-gray-800 dark:text-gray-100" />
                <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password"
                    className="w-full border rounded-lg px-3 py-2 dark:bg-gray-800 dark:text-gray-100" />
                <button className="w-full bg-blue-600 text-white rounded-lg px-3 py-2">Register</button>
                <p className="text-white text-sm">Have an account? <Link to="/login" className="text-blue-600">Login</Link></p>
            </form>
        </div>
    );
}
