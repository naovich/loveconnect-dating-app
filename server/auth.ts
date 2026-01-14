import bcrypt from "bcryptjs";
import { getDb } from "./db";
import { users } from "../drizzle/schema";
import { eq } from "drizzle-orm";

/**
 * Hash a password using bcrypt
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

/**
 * Compare a plain password with a hashed password
 */
export async function comparePassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

/**
 * Register a new user with email and password
 */
export async function registerUser(
  email: string,
  password: string,
  name?: string
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Check if user already exists
  const existingUser = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (existingUser.length > 0) {
    throw new Error("Un utilisateur avec cet email existe déjà");
  }

  // Hash password
  const hashedPassword = await hashPassword(password);

  // Create user
  const result = await db.insert(users).values({
    email,
    password: hashedPassword,
    name: name || null,
    loginMethod: "email",
    openId: null,
    role: "user",
  });

  const userId = result[0].insertId;

  // Get the created user
  const newUser = await db
    .select()
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  return newUser[0];
}

/**
 * Login a user with email and password
 */
export async function loginUser(email: string, password: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Find user by email
  const userResult = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (userResult.length === 0) {
    throw new Error("Email ou mot de passe incorrect");
  }

  const user = userResult[0];

  // Check if user has a password (email auth)
  if (!user.password) {
    throw new Error("Ce compte utilise une autre méthode de connexion");
  }

  // Compare password
  const isValid = await comparePassword(password, user.password);

  if (!isValid) {
    throw new Error("Email ou mot de passe incorrect");
  }

  // Update last signed in
  await db
    .update(users)
    .set({ lastSignedIn: new Date() })
    .where(eq(users.id, user.id));

  return user;
}

/**
 * Get user by ID
 */
export async function getUserById(userId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  return result[0] || null;
}

/**
 * Get user by email
 */
export async function getUserByEmail(email: string) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  return result[0] || null;
}
