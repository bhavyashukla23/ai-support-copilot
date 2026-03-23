import { useState } from "react";
import TicketInput from "./components/TicketInput";
import ResponseDisplay from "./components/ResponseDisplay";
import Loader from "./components/Loader";
import { analyzeTicket } from "./api/ticketApi.js";
import "./index.css";

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (query) => {
    try {
      setLoading(true);
      const res = await analyzeTicket(query);
      setData(res);
    } catch (err) {
      console.error(err);
      alert(" ng went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>🚀 AI Support Copilot</h1>

      <TicketInput onSubmit={handleSubmit} loading={loading} />

      {loading && <Loader />}

      <ResponseDisplay data={data} />
    </div>
  );
}

export default App;
