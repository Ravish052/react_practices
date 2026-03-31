import { useState, useEffect } from "react";

function AutoSearch() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const controller = new AbortController();
    const timeOutId = setTimeout(async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`https://api.example.com/search?q=${query}`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error("FaILED TO FETCH");
        }

        const data = await res.json();
        setResults(data);
      } catch (error: any) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => {
      clearTimeout(timeOutId);
      controller.abort();
    };
  }, [query]);

  return (
    <div style={{ width: "300px", position: "relative" }}>
      <input
        type="text"
        value={query}
        placeholder="Search..."
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: "100%", padding: "8px" }}
      />

      {loading && <div>loading ...</div>}
      {error && <div style={{ color: " red" }}> {error} </div>}

      {results.length > 0 && (
        <ul
          style={{
            // listStyle : "outside"
            padding: 0,
            margin: 0,
            border: "1px solid #ccc",
            position: "absolute",
            width: "100%",
            background: "#fff",
            zIndex: 10,
          }}
        >
          {results.map((item) => (
            <li
              key={item.id}
              style={{ padding: "8px", cursor: "pointer" }}
              onClick={() => {
                setQuery(item.name);
                setResults([]);
              }}
            >
              {item.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AutoSearch;
