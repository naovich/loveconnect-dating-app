import { eq, and, or, sql, ne, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  profiles,
  photos,
  interests,
  userInterests,
  swipes,
  matches,
  messages,
  notifications,
  reports,
  type Profile,
  type InsertProfile,
  type Photo,
  type InsertPhoto,
  type Interest,
  type InsertInterest,
  type InsertUserInterest,
  type Swipe,
  type InsertSwipe,
  type Match,
  type InsertMatch,
  type Message,
  type InsertMessage,
  type Notification,
  type InsertNotification,
  type Report,
  type InsertReport,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// TODO: add feature queries here as your schema grows.

// ============================================================================
// PROFILES
// ============================================================================

export async function getProfileByUserId(userId: number): Promise<Profile | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(profiles).where(eq(profiles.userId, userId)).limit(1);
  return result[0];
}

export async function createProfile(data: InsertProfile): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(profiles).values(data);
  return Number(result[0].insertId);
}

export async function updateProfile(userId: number, data: Partial<InsertProfile>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(profiles).set(data).where(eq(profiles.userId, userId));
}

export async function deleteProfile(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.delete(profiles).where(eq(profiles.userId, userId));
}

// ============================================================================
// PHOTOS
// ============================================================================

export async function getPhotosByUserId(userId: number): Promise<Photo[]> {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(photos).where(eq(photos.userId, userId)).orderBy(photos.order);
}

export async function createPhoto(data: InsertPhoto): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(photos).values(data);
  return Number(result[0].insertId);
}

export async function deletePhoto(photoId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.delete(photos).where(eq(photos.id, photoId));
}

export async function updatePhotoOrder(photoId: number, order: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(photos).set({ order }).where(eq(photos.id, photoId));
}

// ============================================================================
// INTERESTS
// ============================================================================

export async function getAllInterests(): Promise<Interest[]> {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(interests).orderBy(interests.category, interests.name);
}

export async function createInterest(data: InsertInterest): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(interests).values(data);
  return Number(result[0].insertId);
}

export async function getUserInterests(userId: number): Promise<Interest[]> {
  const db = await getDb();
  if (!db) return [];
  
  const result = await db
    .select({
      id: interests.id,
      name: interests.name,
      category: interests.category,
      icon: interests.icon,
      createdAt: interests.createdAt,
    })
    .from(userInterests)
    .innerJoin(interests, eq(userInterests.interestId, interests.id))
    .where(eq(userInterests.userId, userId));
  
  return result;
}

export async function addUserInterest(userId: number, interestId: number): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(userInterests).values({ userId, interestId });
  return Number(result[0].insertId);
}

export async function removeUserInterest(userId: number, interestId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.delete(userInterests).where(
    and(eq(userInterests.userId, userId), eq(userInterests.interestId, interestId))
  );
}

// ============================================================================
// DISCOVERY & SWIPES
// ============================================================================

export async function getDiscoveryProfiles(
  userId: number,
  limit: number = 10
): Promise<Array<Profile & { photos: Photo[]; interests: Interest[] }>> {
  const db = await getDb();
  if (!db) return [];
  
  const currentProfile = await getProfileByUserId(userId);
  if (!currentProfile) return [];
  
  // Get users already swiped
  const swipedUserIds = await db
    .select({ toUserId: swipes.toUserId })
    .from(swipes)
    .where(eq(swipes.fromUserId, userId));
  
  const swipedIds = swipedUserIds.map((s) => s.toUserId);
  
  // Build query conditions
  const conditions = [
    eq(profiles.isActive, true),
    eq(profiles.showMe, true),
    eq(profiles.isProfileComplete, true),
    ne(profiles.userId, userId),
  ];
  
  // Add swiped users exclusion (skip in demo mode)
  const demoMode = process.env.DEMO_MODE_REPEAT_PROFILES === 'true';
  if (!demoMode && swipedIds.length > 0) {
    conditions.push(sql`${profiles.userId} NOT IN (${sql.join(swipedIds, sql`, `)})`);
  }
  
  // Filter by preferences
  if (currentProfile.lookingFor !== "everyone") {
    conditions.push(eq(profiles.gender, currentProfile.lookingFor));
  }
  
  // Get profiles
  const discoveryProfiles = await db
    .select()
    .from(profiles)
    .where(and(...conditions))
    .limit(limit);
  
  // Enrich with photos and interests
  const enrichedProfiles = await Promise.all(
    discoveryProfiles.map(async (profile) => {
      const profilePhotos = await getPhotosByUserId(profile.userId);
      const profileInterests = await getUserInterests(profile.userId);
      return {
        ...profile,
        photos: profilePhotos,
        interests: profileInterests,
      };
    })
  );
  
  return enrichedProfiles;
}

export async function createSwipe(data: InsertSwipe): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(swipes).values(data);
  return Number(result[0].insertId);
}

export async function getSwipe(fromUserId: number, toUserId: number): Promise<Swipe | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db
    .select()
    .from(swipes)
    .where(and(eq(swipes.fromUserId, fromUserId), eq(swipes.toUserId, toUserId)))
    .limit(1);
  
  return result[0];
}

// ============================================================================
// MATCHES
// ============================================================================

export async function checkAndCreateMatch(user1Id: number, user2Id: number): Promise<Match | null> {
  const db = await getDb();
  if (!db) return null;
  
  // Check if both users liked each other
  const swipe1 = await getSwipe(user1Id, user2Id);
  const swipe2 = await getSwipe(user2Id, user1Id);
  
  if (!swipe1 || !swipe2) return null;
  if (swipe1.action === "nope" || swipe2.action === "nope") return null;
  
  // Check if match already exists
  const existingMatch = await db
    .select()
    .from(matches)
    .where(
      or(
        and(eq(matches.user1Id, user1Id), eq(matches.user2Id, user2Id)),
        and(eq(matches.user1Id, user2Id), eq(matches.user2Id, user1Id))
      )
    )
    .limit(1);
  
  if (existingMatch.length > 0) return existingMatch[0];
  
  // Create new match
  const isSuperMatch = swipe1.action === "superlike" || swipe2.action === "superlike";
  const result = await db.insert(matches).values({
    user1Id,
    user2Id,
    isSuperMatch,
  });
  
  const newMatch = await db
    .select()
    .from(matches)
    .where(eq(matches.id, Number(result[0].insertId)))
    .limit(1);
  
  return newMatch[0];
}

export async function getUserMatches(userId: number): Promise<Array<Match & { otherUser: Profile; photos: Photo[] }>> {
  const db = await getDb();
  if (!db) return [];
  
  const userMatches = await db
    .select()
    .from(matches)
    .where(
      and(
        or(eq(matches.user1Id, userId), eq(matches.user2Id, userId)),
        eq(matches.isUnmatched, false)
      )
    )
    .orderBy(desc(matches.matchedAt));
  
  // Enrich with other user profile and photos
  const enrichedMatches = await Promise.all(
    userMatches.map(async (match) => {
      const otherUserId = match.user1Id === userId ? match.user2Id : match.user1Id;
      const otherProfile = await getProfileByUserId(otherUserId);
      const otherPhotos = await getPhotosByUserId(otherUserId);
      
      return {
        ...match,
        otherUser: otherProfile!,
        photos: otherPhotos,
      };
    })
  );
  
  return enrichedMatches;
}

export async function unmatchUsers(matchId: number, unmatchedBy: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(matches).set({
    isUnmatched: true,
    unmatchedBy,
    unmatchedAt: new Date(),
  }).where(eq(matches.id, matchId));
}

export async function getMatchByUsers(user1Id: number, user2Id: number): Promise<Match | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db
    .select()
    .from(matches)
    .where(
      or(
        and(eq(matches.user1Id, user1Id), eq(matches.user2Id, user2Id)),
        and(eq(matches.user1Id, user2Id), eq(matches.user2Id, user1Id))
      )
    )
    .limit(1);
  
  return result[0];
}

// ============================================================================
// MESSAGES
// ============================================================================

export async function getMessagesByMatch(matchId: number): Promise<Message[]> {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(messages).where(eq(messages.matchId, matchId)).orderBy(messages.createdAt);
}

export async function createMessage(data: InsertMessage): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(messages).values(data);
  return Number(result[0].insertId);
}

export async function markMessageAsRead(messageId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(messages).set({
    isRead: true,
    readAt: new Date(),
  }).where(eq(messages.id, messageId));
}

export async function getUnreadMessagesCount(userId: number): Promise<number> {
  const db = await getDb();
  if (!db) return 0;
  
  const result = await db
    .select({ count: sql<number>`count(*)` })
    .from(messages)
    .where(and(eq(messages.receiverId, userId), eq(messages.isRead, false)));
  
  return result[0]?.count || 0;
}

// ============================================================================
// NOTIFICATIONS
// ============================================================================

export async function getUserNotifications(userId: number): Promise<Notification[]> {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(notifications).where(eq(notifications.userId, userId)).orderBy(desc(notifications.createdAt));
}

export async function createNotification(data: InsertNotification): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(notifications).values(data);
  return Number(result[0].insertId);
}

export async function markNotificationAsRead(notificationId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(notifications).set({ isRead: true }).where(eq(notifications.id, notificationId));
}

export async function getUnreadNotificationsCount(userId: number): Promise<number> {
  const db = await getDb();
  if (!db) return 0;
  
  const result = await db
    .select({ count: sql<number>`count(*)` })
    .from(notifications)
    .where(and(eq(notifications.userId, userId), eq(notifications.isRead, false)));
  
  return result[0]?.count || 0;
}

// ============================================================================
// REPORTS
// ============================================================================

export async function createReport(data: InsertReport): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(reports).values(data);
  return Number(result[0].insertId);
}

export async function getReportsByUser(reportedUserId: number): Promise<Report[]> {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(reports).where(eq(reports.reportedUserId, reportedUserId));
}
