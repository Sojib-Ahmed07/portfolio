// src/components/site/schema-map.jsx
// The real tables of this site (src/db/schema.js), with live row counts.
const W = 190, ROW = 25, HEAD = 36;
const tables = (c) => [
  { id: "profile", x: 20, y: 24, cols: ["name", "headline", "about"] },
  { id: "projects", x: 20, y: 236, n: c.projects, cols: ["id", "title", "summary", "published"] },
  { id: "project_skills", x: 300, y: 120, cols: ["project_id", "skill_id"] },
  { id: "skills", x: 580, y: 24, n: c.skills, cols: ["id", "name", "logo", "group_id"] },
  { id: "skill_groups", x: 580, y: 262, n: c.groups, cols: ["id", "name"] },
  { id: "messages", x: 300, y: 300, cols: ["name", "email", "body"] },
];
const links = [["project_skills", "project_id", "projects", "id"], ["project_skills", "skill_id", "skills", "id"], ["skills", "group_id", "skill_groups", "id"]];

export function Schema({ counts }) {
  const all = tables(counts);
  const rowY = (t, col) => t.y + HEAD + ROW * (t.cols.indexOf(col) + 0.5);
  return (
    <svg className="schema" viewBox="0 0 790 420">
      {links.map(([a, ac, b, bc]) => {
        const A = all.find((t) => t.id === a), B = all.find((t) => t.id === b);
        const same = A.x === B.x, right = B.x > A.x;
        const x1 = same || right ? A.x + W : A.x, x2 = same ? B.x + W : right ? B.x : B.x + W;
        const y1 = rowY(A, ac), y2 = rowY(B, bc);
        const mid = same ? A.x + W + 16 : (x1 + x2) / 2;
        return (
          <g key={a + ac}>
            <path d={`M${x1} ${y1}H${mid}V${y2}H${x2}`} />
            <circle cx={x1} cy={y1} r="4" /><circle cx={x2} cy={y2} r="4" />
          </g>
        );
      })}
      {all.map((t) => (
        <g key={t.id} transform={`translate(${t.x} ${t.y})`}>
          <rect width={W} height={HEAD + ROW * t.cols.length + 6} />
          <path d={`M0 ${HEAD - 4}H${W}`} />
          <text x="12" y="22" className="t">{t.id}</text>
          {t.n > 0 && <text x={W - 12} y="22" textAnchor="end">{t.n} {t.n === 1 ? "row" : "rows"}</text>}
          {t.cols.map((col, i) => <text key={col} x="12" y={HEAD + ROW * (i + 0.5) + 5}>{col}</text>)}
        </g>
      ))}
    </svg>
  );
}
