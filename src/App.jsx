import { useState } from "react";
import { FaSearch, FaBookOpen, FaTimes } from "react-icons/fa";
import "./styles.css";

function App() {
  const [bookTitle, setBookTitle] = useState("");
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");

  const searchBooks = async () => {
    if (!bookTitle.trim()) {
      setError("Please enter a book name");
      return;
    }
    setError("");
    const url = `https://openlibrary.org/search.json?title=${bookTitle}`;
    const response = await fetch(url);
    const data = await response.json();
    setBooks(data.docs.slice(0, 10));
  };

  const clearSearch = () => {
    setBookTitle("");
    setBooks([]);
    setError("");
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-white text-center px-6">
      {/* LOGO + TITLE */}
      <div className="flex flex-col items-center mb-6">
        <FaBookOpen className="text-6xl text-pink-400 mb-3 animate-pulse-slow drop-shadow-[0_0_12px_rgba(236,72,153,0.5)]" />
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
          Book Finder
        </h1>
        <p className="text-gray-300 mt-3 text-lg max-w-md">
          Discover your next favorite read —{" "}
          <span className="text-cyan-300">smart</span>,{" "}
          <span className="text-purple-300">simple</span>, and{" "}
          <span className="text-pink-300">beautifully fast ✨</span>
        </p>
      </div>

      {/* SEARCH BAR */}
      <div className="glass-bar mb-10 relative">
        <FaSearch className="absolute left-5 text-gray-400 text-lg" />
        <input
          type="text"
          placeholder="Search for books..."
          value={bookTitle}
          onChange={(e) => setBookTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchBooks()}
          className="search-input"
        />
        {bookTitle && (
          <FaTimes
            className="absolute right-5 text-gray-400 text-lg hover:text-pink-400 cursor-pointer transition"
            onClick={clearSearch}
          />
        )}
      </div>

      {/* ERROR */}
      {error && <p className="text-red-400 mt-4">{error}</p>}

      {/* RESULTS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-6xl mt-5">
        {books.map((book, index) => (
          <div key={index} className="book-card text-center">
            {book.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                alt={book.title}
                className="mx-auto rounded-xl mb-3 h-40 object-cover"
              />
            ) : (
              <div className="h-40 bg-[#2b3162] flex items-center justify-center text-gray-500 rounded-xl">
                No Image
              </div>
            )}
            <h3 className="font-semibold text-gray-100 text-sm md:text-base mt-2">
              {book.title}
            </h3>
            <p className="text-gray-400 text-sm">
              {book.author_name ? book.author_name[0] : "Unknown Author"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
