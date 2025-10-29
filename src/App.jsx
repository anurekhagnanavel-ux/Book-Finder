import { useState } from "react";
import { FaSearch, FaBookOpen, FaTimes, FaMicrophone } from "react-icons/fa";
import "./styles.css";

function App() {
  const [bookTitle, setBookTitle] = useState("");
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  const searchBooks = async () => {
    if (!bookTitle.trim()) {
      setError("Please enter a book name");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const url = `https://openlibrary.org/search.json?title=${bookTitle}`;
      const response = await fetch(url);
      const data = await response.json();
      setBooks(data.docs.slice(0, 12));
    } catch {
      setError("Failed to fetch books. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Voice search
  const handleVoiceSearch = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Voice search not supported in this browser.");
      return;
    }
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      setBookTitle(spokenText);
      setTimeout(searchBooks, 700);
    };
  };

  const clearSearch = () => {
    setBookTitle("");
    setBooks([]);
    setError("");
  };

  const closeDetails = () => {
    setSelectedBook(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-white text-center px-6">
      {/* Header */}
      <div className="flex flex-col items-center mb-6 mt-10">
        <FaBookOpen className="text-6xl text-pink-400 mb-3 animate-pulse-slow" />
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

      {/* Search bar */}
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
            className="absolute right-16 text-gray-400 text-lg hover:text-pink-400 cursor-pointer transition"
            onClick={clearSearch}
          />
        )}
        <FaMicrophone
          className="absolute right-5 text-gray-400 text-lg hover:text-cyan-400 cursor-pointer transition"
          onClick={handleVoiceSearch}
        />
      </div>

      {/* Loading */}
      {loading && <div className="loader"></div>}

      {/* Error */}
      {error && <p className="text-red-400 mt-4">{error}</p>}

      {/* Book details modal */}
      {selectedBook && (
        <div className="modal-overlay" onClick={closeDetails}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {selectedBook.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${selectedBook.cover_i}-L.jpg`}
                alt={selectedBook.title}
                className="w-40 mx-auto rounded-xl mb-4"
              />
            ) : (
              <div className="h-40 bg-[#2b3162] flex items-center justify-center text-gray-500 rounded-xl mb-4">
                No Image
              </div>
            )}
            <h2 className="text-2xl font-bold text-pink-400 mb-2">
              {selectedBook.title}
            </h2>
            <p>
              <strong>Author:</strong>{" "}
              {selectedBook.author_name?.[0] || "Unknown"}
            </p>
            <p>
              <strong>First Published:</strong>{" "}
              {selectedBook.first_publish_year || "N/A"}
            </p>
            <p className="mt-4 text-gray-300">
              {selectedBook.text?.slice(0, 300).join(" ") ||
                "No summary available."}
            </p>
            <button
              onClick={closeDetails}
              className="mt-6 bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-full transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Results */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-6xl mt-5 mb-10">
        {books.map((book, index) => (
          <div
            key={index}
            className="book-card text-center cursor-pointer"
            onClick={() => setSelectedBook(book)}
          >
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

