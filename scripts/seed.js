// scripts/seed.js
// npm run db:seed   Fills an empty database with your profile and skills. It never overwrites anything.
import pg from "pg";
import * as brands from "simple-icons";
import { extraLogos } from "../src/lib/extra-logos.js";

const brand = (slug) => {
  const i = Object.values(brands).find((b) => b.slug === slug);
  if (!i) throw new Error(`No logo called ${slug}`);
  return { kind: "brand", title: i.title, path: i.path, hex: i.hex };
};
const aws = () => {
  const { title, path, hex, viewBox } = extraLogos[0];
  return { kind: "brand", title, path, hex, viewBox };
};
const icon = (name) => ({ kind: "icon", name });

const groups = [
  ["Languages", [["JavaScript", brand("javascript")], ["TypeScript", brand("typescript")], ["Python", brand("python")], ["Go", brand("go")], ["HTML", brand("html5")], ["CSS", brand("css")], ["SQL", icon("database")], ["Bash", brand("gnubash")]]],
  ["Web and mobile", [["React", brand("react")], ["Next.js", brand("nextdotjs")], ["React Native", brand("react")], ["Tailwind CSS", brand("tailwindcss")], ["Expo", brand("expo")], ["Vite", brand("vite")], ["shadcn/ui", brand("shadcnui")], ["TanStack Query", brand("reactquery")], ["Zustand", icon("boxes")], ["PWA", brand("pwa")]]],
  ["Backend", [["Node.js", brand("nodedotjs")], ["NestJS", brand("nestjs")], ["Express", brand("express")], ["Socket.IO", brand("socketdotio")], ["Zod", brand("zod")], ["Hono", brand("hono")], ["FastAPI", brand("fastapi")], ["REST APIs", icon("api")], ["GraphQL", brand("graphql")], ["WebSockets", icon("realtime")], ["BullMQ", icon("layers")]]],
  ["Databases", [["PostgreSQL", brand("postgresql")], ["Neon", brand("neon")], ["Drizzle", brand("drizzle")], ["Prisma", brand("prisma")], ["MongoDB", brand("mongodb")], ["Mongoose", brand("mongoose")], ["Redis", brand("redis")], ["MySQL", brand("mysql")], ["Supabase", brand("supabase")]]],
  ["Sign-in and payments", [["Better Auth", brand("betterauth")], ["NextAuth", icon("lock")], ["JWT", brand("jsonwebtokens")], ["Google sign-in", brand("google")], ["Firebase Auth", brand("firebase")], ["Stripe", brand("stripe")], ["SSLCommerz", icon("card")], ["bKash", icon("wallet")], ["Nagad", icon("phone")]]],
  ["Cloud and DevOps", [["AWS", aws()], ["Docker", brand("docker")], ["CI/CD", icon("loop")], ["GitHub Actions", brand("githubactions")], ["DevOps basics", icon("server")], ["Vercel", brand("vercel")], ["Render", brand("render")], ["Cloudinary", brand("cloudinary")], ["ImageKit", icon("image")], ["Brevo", brand("brevo")], ["Linux", brand("linux")], ["Nginx", brand("nginx")], ["Kubernetes", brand("kubernetes")]]],
  ["AI engineering", [["LangChain", brand("langchain")], ["LangGraph", brand("langgraph")], ["MCP", brand("modelcontextprotocol")], ["AI agents", icon("ai")], ["RAG", icon("rag")], ["Prompt engineering", icon("prompt")], ["Tool calling", icon("tools")], ["Embeddings", icon("embeddings")], ["Vector databases", icon("vectors")], ["LLM evaluation", icon("evals")], ["Hugging Face", brand("huggingface")], ["Ollama", brand("ollama")], ["Pydantic", brand("pydantic")], ["CrewAI", brand("crewai")]]],
  ["Ways of working", [["System design", icon("diagram")], ["Testing", icon("test")], ["Git", brand("git")], ["GitHub", brand("github")], ["Electron", brand("electron")], ["Microservices", icon("boxes")], ["Vitest", brand("vitest")], ["Postman", brand("postman")]]],
];

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
try {
  await client.query("begin");
  const p = await client.query(
    `insert into profile (id, name, role, headline, intro, about, location, github_url, linkedin_url)
     values (1, $1, $2, $3, $4, $5, $6, $7, $8) on conflict (id) do nothing`,
    [
      "Ahmed Sojib",
      "Full-stack developer",
      "I build what people see, and everything behind it.",
      "I’m Ahmed Sojib, a full-stack developer at adEstra Solutions in Dhaka.",
      "I build and look after web products for real clients, from the first database table to the finished screen.\n\nThe parts I care about most are the ones that decide whether an app is ready for real people and real money: who can sign in, who can change what, and what happens when two people press Pay at the same moment.",
      "Dhaka, Bangladesh",
      "https://github.com/Sojib-Ahmed07",
      "https://linkedin.com/in/sojib-ahmed-6814a0387",
    ],
  );
  console.log(p.rowCount ? "Profile added." : "Profile already there, left as it is.");

  const { rows: e } = await client.query("select count(*)::int as n from experiences");
  if (!e[0].n) {
    await client.query(`insert into experiences (role, company, company_url, period, summary) values ($1, $2, $3, $4, $5)`, [
      "Full-stack developer", "adEstra Solutions", "https://www.adestrasolutions.com", "Present",
      "I turn client briefs into data models, APIs and finished interfaces, ship them, and keep them running after launch.",
    ]);
    console.log("Experience added.");
  }

  const { rows: s } = await client.query("select count(*)::int as n from skill_groups");
  if (!s[0].n) {
    let n = 0;
    for (const [gi, [name, list]] of groups.entries()) {
      const { rows } = await client.query("insert into skill_groups (name, sort_order) values ($1, $2) returning id", [name, gi]);
      for (const [si, [skill, logo]] of list.entries()) {
        await client.query("insert into skills (name, group_id, logo, sort_order) values ($1, $2, $3, $4)", [skill, rows[0].id, JSON.stringify(logo), si]);
        n++;
      }
    }
    console.log(`${n} skills added in ${groups.length} groups.`);
  } else console.log("Skills already there, left as they are.");
  await client.query("commit");
} catch (err) {
  await client.query("rollback");
  throw err;
} finally {
  await client.end();
}
