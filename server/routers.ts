import { z } from "zod";
import { COOKIE_NAME } from "../shared/const.js";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import * as db from "./db";
import * as auth from "./auth";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    
    register: publicProcedure
      .input(
        z.object({
          email: z.string().email("Email invalide"),
          password: z.string().min(6, "Le mot de passe doit contenir au moins 6 caractères"),
          name: z.string().min(1).max(255).optional(),
        })
      )
      .mutation(async ({ input }) => {
        try {
          const user = await auth.registerUser(input.email, input.password, input.name);
          return {
            success: true,
            userId: user.id,
          };
        } catch (error) {
          throw new Error(error instanceof Error ? error.message : "Erreur lors de l'inscription");
        }
      }),

    login: publicProcedure
      .input(
        z.object({
          email: z.string().email("Email invalide"),
          password: z.string().min(1, "Le mot de passe est requis"),
        })
      )
      .mutation(async ({ input }) => {
        try {
          const user = await auth.loginUser(input.email, input.password);
          return {
            success: true,
            user: {
              id: user.id,
              email: user.email,
              name: user.name,
            },
          };
        } catch (error) {
          throw new Error(error instanceof Error ? error.message : "Erreur lors de la connexion");
        }
      }),
    
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Profile routes
  profile: router({
    get: protectedProcedure.query(async ({ ctx }) => {
      return db.getProfileByUserId(ctx.user.id);
    }),

    create: protectedProcedure
      .input(
        z.object({
          displayName: z.string().min(1).max(100),
          birthDate: z.date(),
          gender: z.enum(["male", "female", "other"]),
          bio: z.string().max(500).optional(),
          city: z.string().max(100).optional(),
          latitude: z.number().optional(),
          longitude: z.number().optional(),
          lookingFor: z.enum(["male", "female", "everyone"]).default("everyone"),
          minAge: z.number().min(18).max(99).default(18),
          maxAge: z.number().min(18).max(99).default(99),
          maxDistance: z.number().min(1).max(500).default(50),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const profileId = await db.createProfile({
          userId: ctx.user.id,
          ...input,
        });
        return { profileId };
      }),

    update: protectedProcedure
      .input(
        z.object({
          displayName: z.string().min(1).max(100).optional(),
          bio: z.string().max(500).optional(),
          city: z.string().max(100).optional(),
          latitude: z.number().optional(),
          longitude: z.number().optional(),
          lookingFor: z.enum(["male", "female", "everyone"]).optional(),
          minAge: z.number().min(18).max(99).optional(),
          maxAge: z.number().min(18).max(99).optional(),
          maxDistance: z.number().min(1).max(500).optional(),
          showMe: z.boolean().optional(),
          isProfileComplete: z.boolean().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        await db.updateProfile(ctx.user.id, input);
        return { success: true };
      }),
  }),

  // Photos routes
  photos: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return db.getPhotosByUserId(ctx.user.id);
    }),

    add: protectedProcedure
      .input(
        z.object({
          url: z.string().url(),
          order: z.number().default(0),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const photoId = await db.createPhoto({
          userId: ctx.user.id,
          ...input,
        });
        return { photoId };
      }),

    delete: protectedProcedure
      .input(z.object({ photoId: z.number() }))
      .mutation(async ({ input }) => {
        await db.deletePhoto(input.photoId);
        return { success: true };
      }),

    updateOrder: protectedProcedure
      .input(
        z.object({
          photoId: z.number(),
          order: z.number(),
        })
      )
      .mutation(async ({ input }) => {
        await db.updatePhotoOrder(input.photoId, input.order);
        return { success: true };
      }),
  }),

  // Interests routes
  interests: router({
    list: publicProcedure.query(async () => {
      return db.getAllInterests();
    }),

    userInterests: protectedProcedure.query(async ({ ctx }) => {
      return db.getUserInterests(ctx.user.id);
    }),

    add: protectedProcedure
      .input(z.object({ interestId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await db.addUserInterest(ctx.user.id, input.interestId);
        return { success: true };
      }),

    remove: protectedProcedure
      .input(z.object({ interestId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await db.removeUserInterest(ctx.user.id, input.interestId);
        return { success: true };
      }),
  }),

  // Discovery routes
  discovery: router({
    getProfiles: protectedProcedure
      .input(z.object({ limit: z.number().min(1).max(50).default(10) }))
      .query(async ({ ctx, input }) => {
        return db.getDiscoveryProfiles(ctx.user.id, input.limit);
      }),
  }),

  // Swipe routes
  swipes: router({
    create: protectedProcedure
      .input(
        z.object({
          toUserId: z.number(),
          action: z.enum(["like", "nope", "superlike"]),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const swipeId = await db.createSwipe({
          fromUserId: ctx.user.id,
          toUserId: input.toUserId,
          action: input.action,
        });

        // Check for match if it's a like or superlike
        let match = null;
        if (input.action === "like" || input.action === "superlike") {
          match = await db.checkAndCreateMatch(ctx.user.id, input.toUserId);

          // Create notifications for both users if it's a match
          if (match) {
            await db.createNotification({
              userId: ctx.user.id,
              type: "match",
              title: "Nouveau match !",
              body: "Vous avez un nouveau match !",
              relatedUserId: input.toUserId,
              relatedMatchId: match.id,
            });

            await db.createNotification({
              userId: input.toUserId,
              type: "match",
              title: "Nouveau match !",
              body: "Vous avez un nouveau match !",
              relatedUserId: ctx.user.id,
              relatedMatchId: match.id,
            });
          }
        }

        return { swipeId, match };
      }),
  }),

  // Matches routes
  matches: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return db.getUserMatches(ctx.user.id);
    }),

    unmatch: protectedProcedure
      .input(z.object({ matchId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await db.unmatchUsers(input.matchId, ctx.user.id);
        return { success: true };
      }),
  }),

  // Messages routes
  messages: router({
    list: protectedProcedure
      .input(z.object({ matchId: z.number() }))
      .query(async ({ input }) => {
        return db.getMessagesByMatch(input.matchId);
      }),

    send: protectedProcedure
      .input(
        z.object({
          matchId: z.number(),
          receiverId: z.number(),
          content: z.string().min(1).max(1000),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const messageId = await db.createMessage({
          matchId: input.matchId,
          senderId: ctx.user.id,
          receiverId: input.receiverId,
          content: input.content,
        });

        // Create notification for receiver
        await db.createNotification({
          userId: input.receiverId,
          type: "message",
          title: "Nouveau message",
          body: input.content,
          relatedUserId: ctx.user.id,
          relatedMatchId: input.matchId,
        });

        return { messageId };
      }),

    markAsRead: protectedProcedure
      .input(z.object({ messageId: z.number() }))
      .mutation(async ({ input }) => {
        await db.markMessageAsRead(input.messageId);
        return { success: true };
      }),

    unreadCount: protectedProcedure.query(async ({ ctx }) => {
      return db.getUnreadMessagesCount(ctx.user.id);
    }),
  }),

  // Notifications routes
  notifications: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return db.getUserNotifications(ctx.user.id);
    }),

    markAsRead: protectedProcedure
      .input(z.object({ notificationId: z.number() }))
      .mutation(async ({ input }) => {
        await db.markNotificationAsRead(input.notificationId);
        return { success: true };
      }),

    unreadCount: protectedProcedure.query(async ({ ctx }) => {
      return db.getUnreadNotificationsCount(ctx.user.id);
    }),
  }),

  // Reports routes
  reports: router({
    create: protectedProcedure
      .input(
        z.object({
          reportedUserId: z.number(),
          reason: z.string().min(1).max(255),
          description: z.string().max(1000).optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const reportId = await db.createReport({
          reporterId: ctx.user.id,
          reportedUserId: input.reportedUserId,
          reason: input.reason,
          description: input.description,
        });
        return { reportId };
      }),
  }),
});

export type AppRouter = typeof appRouter;
