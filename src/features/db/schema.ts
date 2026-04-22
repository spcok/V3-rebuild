import { table } from "@tanstack/db";

/**
 * KOA-Manager V3 - Core Animal Schema
 * Compliant with Zoo Licensing Act 1981 (ZLA 1981)
 * Tracks medical, husbandry, and regulatory status.
 */
export const animals = table("animals", {
  id: "uuid",
  name: "text",
  species: "text",
  subspecies: "text",
  sex: "text",
  date_of_birth: "date",
  microchip_id: "text",
  is_deleted: "boolean", // Regulatory soft-delete flag
  archived: "boolean",   // Data management flag
  created_at: "timestamptz",
  updated_at: "timestamptz",
  user_initials: "text", // Audit trail: creator/modifier initials
});

export const schema = {
  animals,
};

export type Schema = typeof schema;
export type Animal = typeof animals.$inferSelect;
