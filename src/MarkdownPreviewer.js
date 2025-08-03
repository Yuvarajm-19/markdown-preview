import React, { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { FaCopy, FaDownload, FaFileCode } from "react-icons/fa";

function MarkdownPreviewer() {
  const [markdown, setMarkdown] = useState(() => {
    return localStorage.getItem("markdown") || "# 👋 Welcome to Markdown Previewer\n\nType on the left. Preview on the right.";
  });

  useEffect(() => {
    localStorage.setItem("markdown", markdown);
  }, [markdown]);

  const copyHTML = () => {
    const html = document.getElementById("preview").innerHTML;
    navigator.clipboard.writeText(html);
    alert("✅ HTML copied to clipboard!");
  };

  const exportMarkdown = () => {
    const blob = new Blob([markdown], { type: "text/markdown" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "markdown.md";
    a.click();
  };

  const exportHTML = () => {
    const htmlContent = document.getElementById("preview").innerHTML;
    const blob = new Blob([htmlContent], { type: "text/html" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "markdown.html";
    a.click();
  };

  const wordCount = markdown.trim().split(/\s+/).filter(Boolean).length;
  const charCount = markdown.length;

  return (
    <div className="editor-container">
      {/* Left - Markdown Input */}
      <div className="left-pane">
        <textarea
          className="markdown-input"
          value={markdown}
          onChange={(e) => setMarkdown(e.target.value)}
        />
        <div className="button-group">
          <button onClick={copyHTML}><FaCopy /> Copy HTML</button>
          <button onClick={exportMarkdown}><FaFileCode /> Export .md</button>
          <button onClick={exportHTML}><FaDownload /> Export .html</button>
        </div>
        <p className="stats">{wordCount} words | {charCount} characters</p>
      </div>

      {/* Right - Markdown Preview */}
      <div className="right-pane">
        <div className="preview-box" id="preview">
          <ReactMarkdown>{markdown}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}

export default MarkdownPreviewer;
