import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Add or update a user from Clerk
export const upsertUser = mutation({
  args: {
    clerkId: v.string(),
    email: v.string(),
    fullName: v.string(),
    imageUrl: v.string(),
  },
  handler: async (ctx, args) => {
    // Try to find the user by Clerk ID
    const existing = await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("clerkId"), args.clerkId))
      .first();

    if (existing) {
      // Update user info if needed
      await ctx.db.patch(existing._id, {
        email: args.email,
        fullName: args.fullName,
        imageUrl: args.imageUrl,
      });
      return existing._id;
    } else {
      // Insert new user
      return await ctx.db.insert("users", {
        ...args,
        createdAt: Date.now(),
        isSubscribed: false, // Default to false
      });
    }
  },
});

// Get user by Clerk ID
export const getUserByClerkId = query({
  args: { clerkId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("clerkId"), args.clerkId))
      .first();
  },
});