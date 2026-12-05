import { sql } from "drizzle-orm";
import { jsonb, pgTable, timestamp, uuid, varchar, index } from "drizzle-orm/pg-core";


export interface BoardElement {
  id: string;
  type: string;
  x: number;
  y: number;
  [key: string]: unknown;
}

export const boards = pgTable("boards", {
    id: uuid("id").defaultRandom().primaryKey(),
    title: varchar("title", { length: 100}).notNull().default("Untitled Board"),
    elements: jsonb("elements").$type<BoardElement[]>().notNull().default(sql`'[]'::jsonb`),
    createdAt: timestamp("created_at", { withTimezone: true,}).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true,}).notNull().defaultNow(),
    expiresAt: timestamp("expires_at", { withTimezone: true,}).notNull().defaultNow(),
}, (table) => [
    index("idx_board_expires_at").on(table.expiresAt).where(sql`${table.expiresAt} IS NOT NULL`),
]);