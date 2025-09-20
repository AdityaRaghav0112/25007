import React, { useState, useEffect } from "react";
import { nanoid } from "nanoid";
import { BrowserRouter as Router, Routes, Route, useParams, useNavigate } from "react-router-dom";
import Header from "./MyComponents/Header";
import Footer from "./MyComponents/Footer";

function Shortener() {
  const [longUrl, setLongUrl] = useState("");
  const [urls, setUrls] = useState([]);
  

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("urls")) || [];
    setUrls(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("urls", JSON.stringify(urls));
  }, [urls]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (urls.length >= 5) {
      alert("Limit reached! Only 5 URLs allowed at a time.");
      return;
    }

    const shortCode = nanoid(6);
    const newUrl = { id: shortCode, longUrl };
    setUrls([...urls, newUrl]);
    setLongUrl("");
    console.log("The new link was generated");
  };

  const handleDelete = (id) => {
    setUrls(urls.filter((u) => u.id !== id));
    console.log("delete key was pressed");
    
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="d-flex text-2xl font-bold mb-4 justify-content-center">URL Shortener</h1>
      <form onSubmit={handleSubmit} className="d-flex gap-2 mb-6 justify-content-center">
        <input
          type="url"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          placeholder="Enter a URL"
          className="flex-1 border rounded p-2"
          required
        />
        <button type="submit" className="bg-green-600 text-black px-4 py-2 rounded">
          Shorten
        </button>
        
      </form>

      <ul>
        {urls.map((u) => (
          <li key={u.id} className="d-flex justify-content-center items-center mb-3 my-3">
            <a
              href={`/short/${u.id}`}
              className="text-blue-500 underline"
            >
              {window.location.origin}/short/{u.id}
            </a>
            <button
              onClick={() => handleDelete(u.id)}
              className="text-red-500 mx-2 bg-transparent border-2 rounded "
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RedirectPage({ urls }) {
  const { code } = useParams();
  const navigate = useNavigate();
  
  useEffect(() => {
    const match = urls.find((u) => u.id === code);
    if (match) {
      window.location.href = match.longUrl;
    } else {
      navigate("/");
    }
  }, [code, urls, navigate]);

  return <p>Redirecting...</p>;
}

export default function App() {
  const [urls, setUrls] = useState(() => JSON.parse(localStorage.getItem("urls")) || []);

  return (
    <Router>
      <Header/>
      <Routes>
        <Route path="/" element={<Shortener />} />
        <Route path="/short/:code" element={<RedirectPage urls={urls} />} />
      </Routes>
      <Footer/>
    </Router>
  );
}
