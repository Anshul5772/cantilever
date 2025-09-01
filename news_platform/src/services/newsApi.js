import axios from "axios";

const API = axios.create({
    baseURL: "https://newsapi.org/v2",
    params: { apiKey: import.meta.env.VITE_API_KEY },
});

// Top headlines by country/category/search with pagination
export const getTopHeadlines = async ({
    country = "us",
    category = "general",
    q = "",
    page = 1,
    pageSize = 20,
}) => {
    const res = await API.get("/top-headlines", {
        params: { country, category, q, page, pageSize },
    });
    return res.data; // {status,totalResults,articles}
};

// Everything endpoint (optional for broader search)
// export const searchEverything = async ({ q, page=1, pageSize=20 }) => { ... }
