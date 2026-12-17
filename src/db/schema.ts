import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";

export const advertisements = pgTable("advertisements", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type Advert = typeof advertisements.$inferSelect;
export type NewAdvert = typeof advertisements.$inferInsert;
