import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import News from "./pages/News";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Saved from "./pages/Saved";
import Protected from "./components/Protected";
import { useContext, useEffect } from "react";
import { ThemeContext } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext"; // <-- import

function WithTheme() {
  const { theme } = useContext(ThemeContext);
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme || "light");
  }, [theme]);
  return null;
}

const Categories = () => {
  const loc = useLocation();
  const params = new URLSearchParams(loc.search);
  const q = params.get("q") || "";
  return <News country="us" category="general" q={q} />;
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>      {/* <-- wrap everything here */}
        <WithTheme />
        <Navbar />
        <Routes>
          <Route path="/" element={<Categories />} />
          <Route path="/business" element={<News country="us" category="business" />} />
          <Route path="/entertainment" element={<News country="us" category="entertainment" />} />
          <Route path="/general" element={<News country="us" category="general" />} />
          <Route path="/health" element={<News country="us" category="health" />} />
          <Route path="/science" element={<News country="us" category="science" />} />
          <Route path="/sports" element={<News country="us" category="sports" />} />
          <Route path="/technology" element={<News country="us" category="technology" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/saved" element={
            <Protected><Saved /></Protected>
          } />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
