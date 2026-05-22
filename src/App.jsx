import { useState, useEffect } from "react";

const API_KEY = "960c358fd2c0449f8ce107c15fc15df9";
const CATEGORIES = ["general", "technology", "sports", "business", "entertainment", "health", "science"];

export default function App() {
  const [news, setNews] = useState([]);
  const [category, setCategory] = useState("general");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchNews();
  }, [category]);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://newsapi.org/v2/top-headlines?category=" + category + "&language=en&pageSize=12&apiKey=" + API_KEY);
      const data = await res.json();
      setNews(data.articles || []);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleSearch = async () => {
    if (!searchInput) return;
    setLoading(true);
    try {
      const res = await fetch("https://newsapi.org/v2/everything?q=" + searchInput + "&language=en&pageSize=12&apiKey=" + API_KEY);
      const data = await res.json();
      setNews(data.articles || []);
      setSearch(searchInput);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const filtered = news.filter(function(a) { return a.title && a.urlToImage; });

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-red-700 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-2xl font-bold">NewsNepal</h1>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search news..."
              value={searchInput}
              onChange={function(e) { setSearchInput(e.target.value); }}
              onKeyDown={function(e) { if(e.key === "Enter") handleSearch(); }}
              className="px-3 py-1 rounded-l-full text-black text-sm outline-none w-48"
            />
            <button
              onClick={handleSearch}
              className="bg-yellow-400 text-black px-4 py-1 rounded-r-full font-bold hover:bg-yellow-300"
            >
              Search
            </button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 pb-2 flex gap-2 overflow-x-auto">
          {CATEGORIES.map(function(cat) {
            return (
              <button
                key={cat}
                onClick={function() { setCategory(cat); setSearch(""); setSearchInput(""); }}
                className={"px-4 py-1 rounded-full text-sm capitalize whitespace-nowrap font-medium transition " + (category === cat && !search ? "bg-white text-red-700" : "bg-red-600 hover:bg-red-500")}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </nav>

      {selected && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-screen overflow-y-auto">
            {selected.urlToImage && (
              <img src={selected.urlToImage} className="w-full h-64 object-cover rounded-t-xl" alt={selected.title} />
            )}
            <div className="p-6">
              <h2 className="text-xl font-bold mb-2">{selected.title}</h2>
              <p className="text-gray-500 text-sm mb-3">{selected.source.name}</p>
              <p className="text-gray-700 mb-4">{selected.description}</p>
              <div className="flex gap-3">
                <a href={selected.url} target="_blank" rel="noreferrer" className="bg-red-700 text-white px-5 py-2 rounded-full text-sm font-medium">
                  Read Full Article
                </a>
                <button onClick={function() { setSelected(null); }} className="border border-gray-300 px-5 py-2 rounded-full text-sm">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold capitalize text-gray-800">
            {search ? "Search: " + search : category + " News"}
          </h2>
          <p className="text-gray-500 text-sm mt-1">{filtered.length} articles found</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 border-4 border-red-700 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg">No news found!</p>
          </div>
        ) : (
          <div>
            <div onClick={function() { setSelected(filtered[0]); }} className="cursor-pointer mb-8 rounded-2xl overflow-hidden shadow-lg bg-white hover:shadow-xl transition">
              <div className="md:flex">
                <img src={filtered[0].urlToImage} alt={filtered[0].title} className="w-full md:w-1/2 h-64 object-cover" />
                <div className="p-6 flex flex-col justify-center">
                  <span className="bg-red-700 text-white text-xs px-3 py-1 rounded-full w-fit mb-3">{filtered[0].source.name}</span>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{filtered[0].title}</h3>
                  <p className="text-gray-500 text-sm">{filtered[0].description}</p>
                  <p className="text-gray-400 text-xs mt-3">{new Date(filtered[0].publishedAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.slice(1).map(function(article, index) {
                return (
                  <div key={index} onClick={function() { setSelected(article); }} className="bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer overflow-hidden">
                    <img src={article.urlToImage} alt={article.title} className="w-full h-48 object-cover" />
                    <div className="p-4">
                      <span className="text-red-700 text-xs font-medium">{article.source.name}</span>
                      <h3 className="font-bold text-gray-800 mt-1 mb-2">{article.title}</h3>
                      <p className="text-gray-500 text-sm">{article.description}</p>
                      <p className="text-gray-400 text-xs mt-2">{new Date(article.publishedAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      <footer className="bg-gray-800 text-white text-center py-8 mt-10">
        <h3 className="text-xl font-bold text-red-400 mb-2">NewsNepal</h3>
        <p className="text-gray-400">2025 NewsNepal. Powered by NewsAPI.</p>
        <div className="flex justify-center gap-6 mt-4 text-gray-400">
          <a href="#" className="hover:text-white">About</a>
          <a href="#" className="hover:text-white">Contact</a>
          <a href="#" className="hover:text-white">Privacy Policy</a>
        </div>
      </footer>
    </div>
  );
}