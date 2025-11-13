import React, { useState } from "react";

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={`page ${dark ? "dark" : "light"}`}>
      <header className="topbar">
        <h1>White ↔ Black Transition</h1>
        <div className="controls">
          <button onClick={() => setDark(false)}>White</button>
          <button onClick={() => setDark(true)}>Black</button>

          <label className="toggle">
            <input
              type="checkbox"
              checked={dark}
              onChange={(e) => setDark(e.target.checked)}
            />
            <span className="slider" />
          </label>
        </div>
      </header>

      <main className="sections">
        <section className="panel panel-left">
          <h2>White Section</h2>
          <p>
            This is the white section. Use the toggle or buttons above to switch
            smoothly to the black section.
          </p>
        </section>

        <section className="panel panel-right">
          <h2>Black Section</h2>
          <p>
            This is the black section. A gradient animation will smoothly shift
            between the two.
          </p>
        </section>

        <div className="transition-overlay" aria-hidden="true" />
      </main>

      <footer className="footer">Made with React • Smooth Transition Demo</footer>
    </div>
  );
}

