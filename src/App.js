
import React, { useState } from "react";
import MarkdownPreviewer from "./MarkdownPreviewer";
import { FaMoon, FaSun } from "react-icons/fa";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "App dark" : "App"}>
      <header className="header">
        <h1>📝 Markdown Blog Previewer</h1>
        <button onClick={() => setDarkMode(!darkMode)} className="toggle-btn">
          {darkMode ? <FaSun /> : <FaMoon />} {darkMode ? " Light" : " Dark"} Mode
        </button>
      </header>
      <MarkdownPreviewer />
    </div>
  );
}

export default App;
