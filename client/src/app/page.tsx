"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error ?? "Request failed");
      }

      setOutput(data.output ?? "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <h1>Simple AI Frontend Demo</h1>
      <p className="muted">Enter a prompt, click send, and display the AI response.</p>

      <form className="card" onSubmit={handleSubmit}>
        <textarea
          className="input"
          rows={5}
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Example: Suggest one business pain point in healthcare and one AI solution."
        />
        <div className="row">
          <button type="submit" disabled={loading}>
            {loading ? "Loading..." : "Send"}
          </button>
        </div>
      </form>

      {error ? <p className="error">{error}</p> : null}

      <section className="card">
        <h2>Output</h2>
        <p>{output || "No output yet."}</p>
      </section>
    </main>
  );
}
