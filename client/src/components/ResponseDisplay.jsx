const ResponseDisplay = ({ data }) => {
  if (!data) return null;

  return (
    <>
      <div className="card">
        <h3>🤖 AI Response</h3>
        <pre>{data.response}</pre>
      </div>

      <div className="card">
        <h3>📚 Retrieved Context</h3>
        <ul>
          {data.context.map((item) => (
            <li key={item.id}>{item.text}</li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default ResponseDisplay;