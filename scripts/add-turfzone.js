// scripts/add-turfzone.js
// npm run project:turfzone   Adds the TurfZone project, published. Run it once; change it later in /admin.
// If a project with this address already exists, nothing is changed.
import pg from "pg";

const project = {
  title: "TurfZone",
  slug: "turfzone",
  summary: "Online booking for a sports venue in Mirpur, Dhaka. Players pick a football, badminton or pool slot, pay with bKash or card, and get a QR ticket. The owner runs everything from an admin panel.",
  myRole: "Design and full-stack development",
  year: "2026",
  liveUrl: "https://turf-cms.vercel.app",
  repoUrl: "https://github.com/Sojib-Ahmed07/turf-cms",
  coverUrl: "/work/turfzone/home.webp",
  gallery: ["/work/turfzone/booking.webp", "/work/turfzone/phone-home.webp", "/work/turfzone/phone-booking.webp", "/work/turfzone/phone-grounds.webp", "/work/turfzone/grounds.webp", "/work/turfzone/admin.webp", "/work/turfzone/admin-bookings.webp"],
  skills: ["JavaScript", "React", "Next.js", "Tailwind CSS", "PostgreSQL", "Neon", "Drizzle", "Better Auth", "Google sign-in", "Zod", "bKash", "SSLCommerz", "Cloudinary", "Brevo", "Vercel"],
  body: `A turf is usually booked by phone: you call, the desk checks a notebook, and two teams sometimes turn up for the same hour. TurfZone moves that online for one venue, in plain Bangla, for players and staff alike.

## Two people can never get the same slot
Every booking first takes a lock on that ground in Postgres, then checks real start and end times, including slots that run past midnight into the next day. A unique index in the database is the second safety net. The slot is only held while the player is on the payment page and is free again the moment they cancel.

## Payments that settle once
Players pay with bKash directly, or by card and other wallets through SSLCommerz. The server never trusts what the browser says: it asks the payment company, compares the amount, and marks the payment as paid exactly once, even if several confirmations arrive together. A regular job looks for payments that got lost on the way. If the slot is gone by then, the booking is marked for a refund.

## Different sports, different rules
- Football and badminton are sold by the slot, the swimming pool by the person
- Pool visitors share a slot until it is full
- Each ground has its own hours and prices, with special days when needed
- Promo codes have limits per player, date, time and ground

## From ticket to gate
A confirmed booking gives the player a signed QR ticket on screen and by email. Staff scan it at the gate and mark it as used, so a ticket works only once.

## The owner needs no developer
Photos, offers, texts, menu, colours, prices and opening times are all edited in the admin panel. The overview shows tonight's bookings on a timeline, and bookings taken at the desk go into the same calendar.

The live version is a demo with payments in test mode. The names and bookings in the admin pictures are samples.`,
};

const db = new pg.Client({ connectionString: process.env.DATABASE_URL });
await db.connect();
try {
  await db.query("begin");
  const { rows } = await db.query(
    `insert into projects (title, slug, summary, body, my_role, year, cover_url, gallery, live_url, repo_url, published, featured, sort_order)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, true, true, (select coalesce(max(sort_order), -1) + 1 from projects))
     on conflict (slug) do nothing returning id`,
    [project.title, project.slug, project.summary, project.body, project.myRole, project.year, project.coverUrl, JSON.stringify(project.gallery), project.liveUrl, project.repoUrl],
  );
  if (rows.length) {
    const r = await db.query("insert into project_skills (project_id, skill_id) select $1, id from skills where name = any($2)", [rows[0].id, project.skills]);
    console.log(`TurfZone is added and published, with ${r.rowCount} skills. Edit it in /admin, Projects.`);
  } else console.log("TurfZone is already there, nothing was changed.");
  await db.query("commit");
} catch (e) {
  await db.query("rollback");
  console.error("TurfZone was not added:", e.message);
  process.exitCode = 1;
} finally {
  await db.end();
}
