// src/components/site/rich-text.jsx
// Case study text. A blank line starts a new paragraph, "## " makes a heading, "- " makes a list.
export function RichText({ text }) {
  return text.replace(/\r/g, "").split(/\n{2,}/).filter((b) => b.trim()).map((block, i) => {
    const lines = block.trim().split("\n");
    if (lines[0].startsWith("## ")) {
      const rest = lines.slice(1).join("\n");
      return <div key={i} className="rt-group"><h2>{lines[0].slice(3)}</h2>{rest && <RichText text={rest} />}</div>;
    }
    if (lines.every((l) => l.startsWith("- "))) return <ul key={i}>{lines.map((l, j) => <li key={j}>{l.slice(2)}</li>)}</ul>;
    return <p key={i}>{lines.map((l, j) => <span key={j}>{j > 0 && <br />}{l}</span>)}</p>;
  });
}
