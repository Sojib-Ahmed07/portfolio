// src/components/site/gallery.jsx
// The pictures of a project page. Wide ones fill the row, tall ones (phones) stand next to each other.
"use client";
import { useEffect, useRef, useState } from "react";
import { img } from "@/lib/images";

export function Gallery({ title, pictures }) {
  const root = useRef(null);
  const [tall, setTall] = useState([]);
  const measure = () => setTall([...root.current.querySelectorAll("img")].flatMap((i, n) => (i.naturalHeight > i.naturalWidth * 1.4 ? [n] : [])));
  useEffect(measure, []); // pictures that were ready before this ran
  const list = pictures.map((src, n) => ({ src, n }));
  const show = ({ src, n }) => <img key={n} src={img(src, tall.includes(n) ? 800 : 1800)} alt={`${title}, picture ${n + 1}`} onLoad={measure} />;
  return (
    <div className="case-gallery" ref={root}>
      {list.map((x) => <div key={x.n} className={tall.includes(x.n) ? "tall" : "wide"}>{show(x)}</div>)}
    </div>
  );
}
