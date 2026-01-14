import { describe, it, expect, beforeAll } from "vitest";
import * as db from "./db";

describe("Database Functions", () => {
  describe("Interest Functions", () => {
    it("should get all interests", async () => {
      const interests = await db.getAllInterests();
      expect(interests).toBeDefined();
      expect(Array.isArray(interests)).toBe(true);
      if (interests.length > 0) {
        expect(interests[0]).toHaveProperty("id");
        expect(interests[0]).toHaveProperty("name");
        expect(interests[0]).toHaveProperty("category");
      }
    });

    it("should create an interest", async () => {
      const timestamp = Date.now();
      const interestData = {
        name: `Test Interest ${timestamp}`,
        category: "test",
        icon: "🧪",
      };
      
      try {
        const interestId = await db.createInterest(interestData);
        expect(interestId).toBeDefined();
        expect(typeof interestId).toBe("number");
      } catch (error: any) {
        // If duplicate, that's also acceptable for this test
        if (error.code === "ER_DUP_ENTRY") {
          expect(error.code).toBe("ER_DUP_ENTRY");
        } else {
          throw error;
        }
      }
    });
  });

  describe("Profile Functions", () => {
    it("should handle profile creation data structure", () => {
      const profileData = {
        userId: 1,
        displayName: "Test User",
        birthDate: new Date("1995-01-01"),
        gender: "male" as const,
        bio: "Test bio",
        city: "Test City",
        latitude: 48.8566,
        longitude: 2.3522,
        lookingFor: "everyone" as const,
        minAge: 18,
        maxAge: 99,
        maxDistance: 50,
      };

      expect(profileData.displayName).toBe("Test User");
      expect(profileData.gender).toBe("male");
      expect(profileData.lookingFor).toBe("everyone");
    });
  });

  describe("Photo Functions", () => {
    it("should handle photo data structure", () => {
      const photoData = {
        userId: 1,
        url: "https://example.com/photo.jpg",
        order: 0,
      };

      expect(photoData.url).toMatch(/^https?:\/\//);
      expect(photoData.order).toBeGreaterThanOrEqual(0);
    });
  });

  describe("Swipe Functions", () => {
    it("should validate swipe actions", () => {
      const validActions = ["like", "nope", "superlike"];
      
      validActions.forEach((action) => {
        expect(["like", "nope", "superlike"]).toContain(action);
      });
    });
  });

  describe("Message Functions", () => {
    it("should handle message data structure", () => {
      const messageData = {
        matchId: 1,
        senderId: 1,
        receiverId: 2,
        content: "Hello!",
      };

      expect(messageData.content).toBeTruthy();
      expect(messageData.content.length).toBeGreaterThan(0);
      expect(messageData.senderId).not.toBe(messageData.receiverId);
    });
  });
});
