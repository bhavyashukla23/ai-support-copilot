import { useState } from "react";

const TicketInput = ({ onSubmit, loading }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = () => {
    if (!query.trim()) return;
    onSubmit(query);
  };

  return (
    <div className="card">
      <h2>Enter Support Query</h2>

      <textarea
        placeholder="e.g. My payment failed but money was deducted"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Analyzing..." : "Analyze Ticket"}
      </button>
    </div>
  );
};

export default TicketInput;