import { useEffect, useRef, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

function formatBytes(bytes) {
  return bytes < 1024 * 1024
    ? `${(bytes / 1024).toFixed(0)} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function App() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    return () => preview && URL.revokeObjectURL(preview);
  }, [preview]);

  function selectFile(selected) {
    if (!selected) return;
    if (!selected.type.startsWith("image/")) {
      setError("That isn't an image. Try a PNG, JPG or WebP.");
      return;
    }
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setResult(null);
    setError("");
  }

  function clearFile() {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  }

  function handleDrop(event) {
    event.preventDefault();
    setDragging(false);
    selectFile(event.dataTransfer.files[0]);
  }

  async function analyze() {
    if (!file) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(`${API_URL}/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Analysis failed.");
      console.log("Backend response:", data);
      setResult(data);
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Can't reach the server. Is the API running?"
          : err.message,
      );
    } finally {
      setLoading(false);
    }
  }

  const width = Number(result?.width);
  const height = Number(result?.height);
  const hasDims = width > 0 && height > 0;
  const d = hasDims ? gcd(width, height) : 1;

  // Computed extras, only when the backend gave usable dimensions
  const stats = hasDims
    ? [
        [`${width / d}:${height / d}`, "Ratio"],
        [((width * height) / 1e6).toFixed(1), "Megapixels"],
        [formatBytes(file.size), "Size"],
        [file.type.replace("image/", "").toUpperCase(), "Format"],
      ]
    : [];

  // Every simple field the backend returned, so nothing is hidden
  const readout = result
    ? Object.entries(result)
        .filter(([, v]) => ["string", "number", "boolean"].includes(typeof v))
        .map(([k, v]) => [
          k.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
          typeof v === "number" ? v.toLocaleString() : String(v),
        ])
    : [];

  return (
    <div className="app">
      <header className="header">
        <span className="wordmark">
          <span className="wordmark-dot" aria-hidden="true" />
          Image Analyzer
        </span>
      </header>

      <main className="main">
        {!preview ? (
          <label
            htmlFor="image-upload"
            className={`dropzone ${dragging ? "is-dragging" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
          >
            <i className="mark tl" />
            <i className="mark tr" />
            <i className="mark bl" />
            <i className="mark br" />
            <span className="plus" aria-hidden="true" />
            <span className="dropzone-title">Drop an image</span>
            <span className="dropzone-hint">or click to browse</span>
          </label>
        ) : (
          <>
            <div className="stage">
              <div className="dim dim-x">
                {hasDims && (
                  <>
                    <span className="line" />
                    <span className="dim-label">
                      {width.toLocaleString()} px
                    </span>
                    <span className="line" />
                  </>
                )}
              </div>

              <div className="dim dim-y">
                {hasDims && (
                  <>
                    <span className="line" />
                    <span className="dim-label">
                      {height.toLocaleString()} px
                    </span>
                    <span className="line" />
                  </>
                )}
              </div>

              <div className={`frame ${loading ? "is-scanning" : ""}`}>
                <i className="mark tl" />
                <i className="mark tr" />
                <i className="mark bl" />
                <i className="mark br" />
                <img src={preview} alt="Selected upload" />
                {loading && <span className="scan" aria-hidden="true" />}
              </div>
            </div>

            {!result && <p className="filename">{file.name}</p>}

            {readout.length > 0 && (
              <dl className="readout">
                {readout.map(([label, value]) => (
                  <div className="readout-row" key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {stats.length > 0 && (
              <dl className="stats">
                {stats.map(([value, label], i) => (
                  <div className="stat" key={label} style={{ "--i": i }}>
                    <dd>{value}</dd>
                    <dt>{label}</dt>
                  </div>
                ))}
              </dl>
            )}

            <div className="actions">
              {!result && (
                <button
                  className="btn-primary"
                  onClick={analyze}
                  disabled={loading}
                >
                  {loading ? "Analyzing" : "Analyze"}
                </button>
              )}
              <button
                className="btn-ghost"
                onClick={() => inputRef.current?.click()}
              >
                Replace
              </button>
              <button className="btn-ghost" onClick={clearFile}>
                Remove
              </button>
            </div>
          </>
        )}

        {error && (
          <p className="alert" role="alert">
            {error}
          </p>
        )}

        <input
          ref={inputRef}
          id="image-upload"
          type="file"
          accept="image/*"
          onChange={(e) => selectFile(e.target.files[0])}
          hidden
        />
      </main>
    </div>
  );
}

export default App;
