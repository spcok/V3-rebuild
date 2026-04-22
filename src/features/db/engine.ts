import { PGlite } from "@electric-sql/pglite";
import { live } from "@electric-sql/pglite/live";
import { createDB } from "@tanstack/db";
import { schema } from "./schema";

/**
 * KOA-Manager V3 - Database Engine
 * Initializes the PGlite singleton for SQL mutations and 
 * the TanStack DB instance for reactive querying.
 */

// Singleton PGlite instance for raw SQL mutations and parity with Supabase backend
export const pg = await PGlite.create({
  dataDir: "idb://koa-offline-vault",
  extensions: {
    live,
  },
});

// Singleton TanStack DB instance for reactive UI state and "Revolving Door" sync patterns
export const db = createDB({
  pg,
  schema,
});

/**
 * Diagnostic: Connection health check
 * Verified during initial boot as per architectural constraints.
 */
export async function testDBConnection() {
  try {
    const result = await pg.query("SELECT 1 as connected;");
    console.log("Offline Vault Connected:", result.rows[0]);
    return true;
  } catch (error) {
    console.error("Critical: Offline Vault Connection Failed", error);
    return false;
  }
}
