import { pgTable, text, serial, integer, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const idososTable = pgTable("idosos", {
  id:             serial("id").primaryKey(),
  nome:           text("nome").notNull(),
  idade:          integer("idade").notNull(),
  dataNascimento: date("data_nascimento").notNull(),
  comorbidades:   text("comorbidades"),
  restricoes:     text("restricoes"),
  observacoes:    text("observacoes"),
});

export const insertIdosoSchema = createInsertSchema(idososTable).omit({ id: true });
export type InsertIdoso = z.infer<typeof insertIdosoSchema>;
export type Idoso = typeof idososTable.$inferSelect;
