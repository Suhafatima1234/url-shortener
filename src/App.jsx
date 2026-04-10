import { useState } from "react";

const API_URL = "https://o1khadol23.execute-api.ap-south-1.amazonaws.com";

export default function App() {
  const [url, setUrl] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleShorten = async () => {
    if (!url) return;
    setLoading(true);
    setError("");
    setShortCode("");

    try {
      const res = await fetch(`${API_URL}/shorten`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (data.short_code) {
        setShortCode(`${API_URL}/${data.short_code}`);
      } else {
        setError("Something went wrong. Try again.");
      }
    } catch (err) {
      setError("Network error. Check your API.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shortCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>URL Shortener</h1>
        <p style={styles.subtitle}>Paste a long URL and get a short one instantly</p>

        <div style={styles.inputRow}>
          <input
            style={styles.input}
            type="text"
            placeholder="https://example.com/very/long/url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleShorten()}
          />
          <button
            style={styles.button}
            onClick={handleShorten}
            disabled={loading}
          >
            {loading ? "Shortening..." : "Shorten"}
          </button>
        </div>

        {error && <p style={styles.error}>{error}</p>}

        {shortCode && (
          <div style={styles.resultBox}>
            <p style={styles.resultLabel}>Your short link:</p>
            <div style={styles.resultRow}>
              <a href={shortCode} target="_blank" rel="noreferrer" style={styles.link}>
                {shortCode}
              </a>
              <button style={styles.copyBtn} onClick={handleCopy}>
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f0f4f8",
    fontFamily: "sans-serif",
  },
  card: {
    background: "#fff",
    borderRadius: "16px",
    padding: "40px",
    width: "100%",
    maxWidth: "560px",
    boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    margin: "0 0 8px",
    color: "#1a1a2e",
  },
  subtitle: {
    color: "#666",
    marginBottom: "28px",
    fontSize: "15px",
  },
  inputRow: {
    display: "flex",
    gap: "10px",
  },
  input: {
    flex: 1,
    padding: "12px 16px",
    borderRadius: "8px",
    border: "1.5px solid #ddd",
    fontSize: "15px",
    outline: "none",
  },
  button: {
    padding: "12px 20px",
    background: "#6C63FF",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    cursor: "pointer",
    fontWeight: "600",
  },
  error: {
    color: "#e53e3e",
    marginTop: "12px",
    fontSize: "14px",
  },
  resultBox: {
    marginTop: "24px",
    background: "#f7f7ff",
    borderRadius: "10px",
    padding: "16px 20px",
    border: "1.5px solid #e0e0ff",
  },
  resultLabel: {
    fontSize: "13px",
    color: "#888",
    marginBottom: "8px",
  },
  resultRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px",
  },
  link: {
    color: "#6C63FF",
    fontSize: "15px",
    wordBreak: "break-all",
  },
  copyBtn: {
    padding: "6px 14px",
    background: "#6C63FF",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
    whiteSpace: "nowrap",
  },
};