const ToggleView = ({ view, setView }) => {
  return (
    <button
      onClick={() => setView(view === "table" ? "grid" : "table")}
      className="toggle-btn"
    >
      {view === "table" ? "📊 Switch to Grid" : "📋 Switch to Table"}
    </button>
  );
};

export default ToggleView;