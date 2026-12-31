// src/lib/validation.js
import { z } from "zod";
import { generalIcons } from "./general-icons.js";

const text = (max, label) => z.string().trim().max(max, { error: `${label} is too long (${max} characters at most).` });
const required = (max, label) => text(max, label).min(1, { error: `${label} is missing.` });
const link = z.string().trim().max(1000).refine((v) => !v || /^https?:\/\/[^\s]+\.[^\s]+$/i.test(v), { error: "Use a full address that starts with https://" });
// a picture can also be a file in this project's public folder, like /work/my-project/home.webp
const picture = z.string().trim().max(1000).refine((v) => !v || /^https?:\/\/[^\s]+\.[^\s]+$/i.test(v) || /^\/(?!\/)[\w./-]+\.(webp|png|jpe?g|avif)$/i.test(v), { error: "Use an address that starts with https://, or a file from the public folder like /work/my-project/home.webp" });

const logo = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("brand"),
    title: z.string().max(120),
    path: z.string().max(40000).regex(/^[\d\s.,a-zA-Z+-]+$/),
    hex: z.string().regex(/^[0-9a-fA-F]{6}$/),
    viewBox: z.string().regex(/^[\d\s.-]+$/).optional(),
  }),
  z.object({ kind: z.literal("icon"), name: z.string().refine((n) => Object.hasOwn(generalIcons, n)) }),
  z.object({
    kind: z.literal("image"),
    src: z.string().max(140000, { error: "That logo file is too big. Use one under 100 KB." }).regex(/^data:image\/(svg\+xml|png|webp);base64,[A-Za-z0-9+/=]+$/, { error: "Use an SVG, PNG or WebP file." }),
  }),
]);

export const skillSchema = z.object({
  id: z.number().int().positive().optional(),
  name: required(60, "The name"),
  groupId: z.number({ error: "Choose a group." }).int().positive({ error: "Choose a group." }),
  logo,
  learning: z.boolean(),
  visible: z.boolean(),
});
export const groupSchema = z.object({ id: z.number().int().positive().optional(), name: required(60, "The group name") });

export const projectSchema = z.object({
  id: z.number().int().positive().optional(),
  title: required(120, "The title"),
  slug: z.string().trim().toLowerCase().max(120).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, { error: "Use small letters, numbers and dashes, like my-project." }),
  summary: text(300, "The summary"),
  body: text(20000, "The case study"),
  myRole: text(120, "Your role"),
  year: text(20, "The year"),
  coverUrl: picture,
  videoUrl: link,
  gallery: z.array(picture).max(20, { error: "20 pictures at most." }).transform((a) => a.filter(Boolean)),
  liveUrl: link,
  repoUrl: link,
  published: z.boolean(),
  featured: z.boolean(),
  skillIds: z.array(z.number().int().positive()).max(100),
});

export const profileSchema = z.object({
  name: required(80, "Your name"),
  role: text(100, "Your role"),
  headline: required(140, "The headline"),
  intro: text(300, "The introduction"),
  about: text(4000, "The about text"),
  location: text(100, "The location"),
  photoUrl: link,
  email: z.union([z.literal(""), z.email({ error: "That email address doesn’t look right." })]),
  whatsapp: z.string().trim().max(30).regex(/^(\+?[\d\s-]{8,})?$/, { error: "Use the full number with country code, like +880 1712 345678." }),
  cvUrl: link,
  githubUrl: link,
  linkedinUrl: link,
});

export const experienceSchema = z.object({
  id: z.number().int().positive().optional(),
  role: required(100, "The role"),
  company: required(100, "The company"),
  companyUrl: link,
  period: text(60, "The period"),
  summary: text(600, "The description"),
});

export const messageSchema = z.object({
  name: required(80, "Your name"),
  email: z.email({ error: "That email address doesn’t look right." }).max(200),
  body: text(4000, "Your message").min(10, { error: "Write a little more, so I know how to help." }),
});

/** zod result -> { field: "message" } */
export function fieldErrors(error) {
  const out = {};
  for (const i of error.issues) out[i.path[0] ?? "form"] ??= i.message;
  return out;
}
