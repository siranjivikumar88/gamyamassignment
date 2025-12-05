import { useState, useEffect } from "react";
import useDebounce from "../hooks/useDebounce";

const SearchBar = ({ setSearch }) => {
  const [text, setText] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const debounced = useDebounce(text, 500);

  useEffect(() => {
    setSearch(debounced);
    setIsSearching(false);
  }, [debounced, setSearch]);

  useEffect(() => {
    if (text) {
      setIsSearching(true);
    }
  }, [text]);

  const handleClear = () => {
    setText("");
    setSearch("");
  };

  return (
    <div style={{ position: "relative", flex: 1, minWidth: "250px" }}>
      <input
        type="text"
        placeholder="🔍 Search products (e.g., yogamat, mouse, chair)..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="search-input"
        style={{ 
          width: "100%", 
          paddingRight: text ? "40px" : "16px",
          borderColor: isSearching ? "#fbbf24" : ""
        }}
      />
      {text && (
        <button
          onClick={handleClear}
          style={{
            position: "absolute",
            right: "10px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "20px",
            color: "#6b7280",
            fontWeight: "bold"
          }}
          title="Clear search"
        >
          ×
        </button>
      )}
      {isSearching && (
        <span style={{
          position: "absolute",
          right: text ? "40px" : "10px",
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: "12px",
          color: "#fbbf24",
          fontWeight: "600"
        }}>
          ⏳
        </span>
      )}
    </div>
  );
};

export default SearchBar;