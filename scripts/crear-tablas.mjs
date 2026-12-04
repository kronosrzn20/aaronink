import { createClient } from "@libsql/client";
import { readFileSync } from "node:fs";

const { TURSO_DATABASE_URL: url, TURSO_AUTH_TOKEN: authToken } = process.env;
if (!url || !authToken) throw new Error("Faltan variables en .env.local");

const db = createClient({ url, authToken });
await db.executeMultiple(readFileSync("scripts/setup-database.sql", "utf8"));
const r = await db.execute("SELECT name FROM sqlite_master WHERE type='table'");
console.log("Tablas:", r.rows.map(x => x.name).join(", "));
