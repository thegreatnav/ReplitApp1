import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Meme template types from Imgflip API
export const memeTemplateSchema = z.object({
  id: z.string(),
  name: z.string(),
  url: z.string(),
  width: z.number(),
  height: z.number(),
  box_count: z.number(),
});

export type MemeTemplate = z.infer<typeof memeTemplateSchema>;

// Hashtag data types from Apify API
export const hashtagDataSchema = z.object({
  hashtag: z.string(),
  count: z.number(),
  growth_rate: z.number().optional(),
  platform: z.enum(['instagram', 'tiktok', 'youtube']),
  last_updated: z.string(),
});

export type HashtagData = z.infer<typeof hashtagDataSchema>;

// API response schemas
export const imgflipResponseSchema = z.object({
  success: z.boolean(),
  data: z.object({
    memes: z.array(memeTemplateSchema),
  }),
});

export const apifyHashtagResponseSchema = z.object({
  hashtags: z.array(hashtagDataSchema),
});

export type ImgflipResponse = z.infer<typeof imgflipResponseSchema>;
export type ApifyHashtagResponse = z.infer<typeof apifyHashtagResponseSchema>;