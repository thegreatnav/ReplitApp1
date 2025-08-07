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

// Dashboard filter types
export const dashboardFiltersSchema = z.object({
  year: z.string().optional(),
  platform: z.enum(['all', 'instagram', 'tiktok', 'youtube']).default('all'),
  category: z.string().optional(),
  region: z.string().optional(),
  hashtag: z.string().optional(),
});

export type DashboardFilters = z.infer<typeof dashboardFiltersSchema>;

// Time series data for animated charts
export const timeSeriesDataSchema = z.object({
  timestamp: z.string(),
  value: z.number(),
  label: z.string(),
  category: z.string().optional(),
});

export type TimeSeriesData = z.infer<typeof timeSeriesDataSchema>;

// Enhanced meme data with metadata
export const enhancedMemeDataSchema = z.object({
  id: z.string(),
  name: z.string(),
  url: z.string(),
  category: z.string(),
  platform: z.string(),
  region: z.string(),
  year: z.string(),
  popularity_score: z.number(),
  engagement_rate: z.number(),
  hashtags: z.array(z.string()),
  time_series: z.array(timeSeriesDataSchema),
});

export type EnhancedMemeData = z.infer<typeof enhancedMemeDataSchema>;