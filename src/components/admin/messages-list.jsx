// src/components/admin/messages-list.jsx
"use client";
import { useSave } from "@/components/use-save";
import { deleteMessage, setRead } from "@/lib/actions/admin";
export function MessagesList({ messages }) {
  const { pending, save, error } = useSave();
  return (
    <>
      <div className="page-head"><h1>Messages</h1></div>
      {error && <p className="err" role="alert">{error}</p>}
      {!messages.length && <p className="empty">No messages yet. Anything sent from your contact form lands here.</p>}
      {messages.map((m) => (
        <article className="message" key={m.id} data-unread={!m.read}>
          <header><h2>{m.name}</h2><span>{m.date}</span></header>
          <p>{m.body}</p>
          <div className="row">
            <a className="b b-small" href={`mailto:${m.email}`}>Reply to {m.email}</a>
            <button className="b b-small" disabled={pending} onClick={() => save(() => setRead(m.id, !m.read))}>{m.read ? "Mark as unread" : "Mark as read"}</button>
            <button className="b b-small" disabled={pending} onClick={() => confirm("Delete this message for good?") && save(() => deleteMessage(m.id))}>Delete</button>
          </div>
        </article>
      ))}
    </>
  );
}
