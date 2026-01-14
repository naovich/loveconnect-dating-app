import { boolean, int, mysqlEnum, mysqlTable, text, timestamp, varchar, float, index } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }).unique(),
  password: varchar("password", { length: 255 }), // Hashed password for email/password auth
  loginMethod: varchar("loginMethod", { length: 64 }).default("email"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Profiles table - Extended user information for dating app
 */
export const profiles = mysqlTable("profiles", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  // Basic info
  displayName: varchar("displayName", { length: 100 }).notNull(),
  birthDate: timestamp("birthDate").notNull(),
  gender: mysqlEnum("gender", ["male", "female", "other"]).notNull(),
  bio: text("bio"),
  // Location
  city: varchar("city", { length: 100 }),
  latitude: float("latitude"),
  longitude: float("longitude"),
  // Preferences
  lookingFor: mysqlEnum("lookingFor", ["male", "female", "everyone"]).notNull().default("everyone"),
  minAge: int("minAge").notNull().default(18),
  maxAge: int("maxAge").notNull().default(99),
  maxDistance: int("maxDistance").notNull().default(50), // in km
  // Profile status
  isActive: boolean("isActive").notNull().default(true),
  isProfileComplete: boolean("isProfileComplete").notNull().default(false),
  showMe: boolean("showMe").notNull().default(true), // Show profile in discovery
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  userIdIdx: index("userId_idx").on(table.userId),
  locationIdx: index("location_idx").on(table.latitude, table.longitude),
}));

export type Profile = typeof profiles.$inferSelect;
export type InsertProfile = typeof profiles.$inferInsert;

/**
 * Photos table - User photos for profile
 */
export const photos = mysqlTable("photos", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  url: varchar("url", { length: 500 }).notNull(),
  order: int("order").notNull().default(0), // Display order (0 = primary photo)
  isVerified: boolean("isVerified").notNull().default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("userId_idx").on(table.userId),
}));

export type Photo = typeof photos.$inferSelect;
export type InsertPhoto = typeof photos.$inferInsert;

/**
 * Interests table - Predefined interests/tags
 */
export const interests = mysqlTable("interests", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 50 }).notNull().unique(),
  category: varchar("category", { length: 50 }), // e.g., "hobbies", "sports", "music"
  icon: varchar("icon", { length: 50 }), // Icon name
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Interest = typeof interests.$inferSelect;
export type InsertInterest = typeof interests.$inferInsert;

/**
 * User Interests - Many-to-many relationship
 */
export const userInterests = mysqlTable("userInterests", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  interestId: int("interestId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("userId_idx").on(table.userId),
  interestIdIdx: index("interestId_idx").on(table.interestId),
}));

export type UserInterest = typeof userInterests.$inferSelect;
export type InsertUserInterest = typeof userInterests.$inferInsert;

/**
 * Swipes table - User swipe actions (like, nope, super like)
 */
export const swipes = mysqlTable("swipes", {
  id: int("id").autoincrement().primaryKey(),
  fromUserId: int("fromUserId").notNull(),
  toUserId: int("toUserId").notNull(),
  action: mysqlEnum("action", ["like", "nope", "superlike"]).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  fromUserIdIdx: index("fromUserId_idx").on(table.fromUserId),
  toUserIdIdx: index("toUserId_idx").on(table.toUserId),
  uniqueSwipe: index("unique_swipe").on(table.fromUserId, table.toUserId),
}));

export type Swipe = typeof swipes.$inferSelect;
export type InsertSwipe = typeof swipes.$inferInsert;

/**
 * Matches table - Mutual likes between users
 */
export const matches = mysqlTable("matches", {
  id: int("id").autoincrement().primaryKey(),
  user1Id: int("user1Id").notNull(),
  user2Id: int("user2Id").notNull(),
  isSuperMatch: boolean("isSuperMatch").notNull().default(false), // If one used super like
  isUnmatched: boolean("isUnmatched").notNull().default(false),
  unmatchedBy: int("unmatchedBy"), // User who unmatched
  matchedAt: timestamp("matchedAt").defaultNow().notNull(),
  unmatchedAt: timestamp("unmatchedAt"),
}, (table) => ({
  user1IdIdx: index("user1Id_idx").on(table.user1Id),
  user2IdIdx: index("user2Id_idx").on(table.user2Id),
}));

export type Match = typeof matches.$inferSelect;
export type InsertMatch = typeof matches.$inferInsert;

/**
 * Messages table - Chat messages between matched users
 */
export const messages = mysqlTable("messages", {
  id: int("id").autoincrement().primaryKey(),
  matchId: int("matchId").notNull(),
  senderId: int("senderId").notNull(),
  receiverId: int("receiverId").notNull(),
  content: text("content").notNull(),
  isRead: boolean("isRead").notNull().default(false),
  readAt: timestamp("readAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  matchIdIdx: index("matchId_idx").on(table.matchId),
  senderIdIdx: index("senderId_idx").on(table.senderId),
  receiverIdIdx: index("receiverId_idx").on(table.receiverId),
}));

export type Message = typeof messages.$inferSelect;
export type InsertMessage = typeof messages.$inferInsert;

/**
 * Notifications table - User notifications
 */
export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  type: mysqlEnum("type", ["match", "message", "like", "superlike"]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  body: text("body"),
  relatedUserId: int("relatedUserId"), // The user who triggered the notification
  relatedMatchId: int("relatedMatchId"),
  isRead: boolean("isRead").notNull().default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("userId_idx").on(table.userId),
}));

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;

/**
 * Reports table - User reports for inappropriate behavior
 */
export const reports = mysqlTable("reports", {
  id: int("id").autoincrement().primaryKey(),
  reporterId: int("reporterId").notNull(),
  reportedUserId: int("reportedUserId").notNull(),
  reason: varchar("reason", { length: 255 }).notNull(),
  description: text("description"),
  status: mysqlEnum("status", ["pending", "reviewed", "resolved"]).notNull().default("pending"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  resolvedAt: timestamp("resolvedAt"),
}, (table) => ({
  reporterIdIdx: index("reporterId_idx").on(table.reporterId),
  reportedUserIdIdx: index("reportedUserId_idx").on(table.reportedUserId),
}));

export type Report = typeof reports.$inferSelect;
export type InsertReport = typeof reports.$inferInsert;
