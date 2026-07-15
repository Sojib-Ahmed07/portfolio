import {
  SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss,
  SiNodedotjs, SiExpress, SiMongodb, SiMongoose, SiPrisma, SiPostgresql,
  SiBetterauth, SiFirebase, SiGoogle, SiJsonwebtokens,
  SiVercel, SiRender, SiCloudinary, SiStripe, SiBrevo,
  SiGit, SiGithub, SiDocker, SiNestjs,
} from 'react-icons/si'
import {
  KeyRound, Image, CreditCard, Webhook, Blocks,
  Infinity as InfinityIcon, Database, BarChart3, GalleryHorizontal,
} from 'lucide-react'

// Maps a skill / tech-stack label (exact string used in content) to an icon
// component. Anything not listed here simply renders without an icon —
// this is intentional graceful fallback for niche tools with no brand mark.
export const TECH_ICONS = {
  'JavaScript':       SiJavascript,
  'TypeScript':       SiTypescript,
  'React':            SiReact,
  'Next.js':          SiNextdotjs,
  'Tailwind CSS':     SiTailwindcss,
  'Tailwind CSS v4':  SiTailwindcss,
  'Node.js':          SiNodedotjs,
  'Express.js':       SiExpress,
  'MongoDB':          SiMongodb,
  'Mongoose':         SiMongoose,
  'Prisma ORM':       SiPrisma,
  'Prisma':           SiPrisma,
  'PostgreSQL':       SiPostgresql,
  'Neon':             Database,
  'Better Auth':      SiBetterauth,
  'NextAuth':         KeyRound,
  'Firebase Auth':    SiFirebase,
  'Google OAuth':     SiGoogle,
  'Custom JWT':       SiJsonwebtokens,
  'Vercel':           SiVercel,
  'Render':           SiRender,
  'Cloudinary':       SiCloudinary,
  'ImageKit':         Image,
  'SSLCommerz':       CreditCard,
  'Stripe':           SiStripe,
  'Brevo':            SiBrevo,
  'Git':              SiGit,
  'GitHub':           SiGithub,
  'Docker':           SiDocker,
  'Docker (basics)':  SiDocker,
  'REST APIs':        Webhook,
  'NestJS':           SiNestjs,
  'System Design':    Blocks,
  'DevOps':           InfinityIcon,
  'Recharts':         BarChart3,
  'Embla Carousel':   GalleryHorizontal,
}
