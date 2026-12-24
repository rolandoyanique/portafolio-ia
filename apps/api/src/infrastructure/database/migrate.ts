import "dotenv/config";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createDatabaseClient } from "./client.js";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required to run database migrations.");
}

const migrationUrl = new URL("./migrations/001_initial.sql", import.meta.url);
const migration = await readFile(fileURLToPath(migrationUrl), "utf8");
const database = createDatabaseClient(connectionString);

try {
  await database.unsafe(migration);
  console.info("Database migrations completed.");
} finally {
  await database.end();
}
