// src/db/index.js
import "server-only";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema.js";

const pool = (globalThis.__portfolioPool ??= new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 5 }));
export const db = drizzle(pool, { schema });
