import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Query all hazards near a location
export const getHazards = query({
  args: {
    lat: v.number(),
    lng: v.number(),
    radius: v.optional(v.number()), // meters
  },
  handler: async (ctx, args) => {
    // For simplicity, return all hazards (implement geo-filtering as needed)
    return await ctx.db.query("hazards").collect();
  },
});

// Report a new hazard
export const reportHazard = mutation({
  args: {
    type: v.string(),
    lat: v.number(),
    lng: v.number(),
    userId: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("hazards", {
      type: args.type,
      location: { lat: args.lat, lng: args.lng },
      verifiedBy: [],
      createdBy: args.userId,
      createdAt: Date.now(),
    });
  },
});

// Verify a hazard
export const verifyHazard = mutation({
  args: { hazardId: v.id("hazards"), userId: v.string() },
  handler: async (ctx, args) => {
    const hazard = await ctx.db.get(args.hazardId);
    if (!hazard) return;
    if (!hazard.verifiedBy.includes(args.userId)) {
      hazard.verifiedBy.push(args.userId);
      await ctx.db.patch(args.hazardId, { verifiedBy: hazard.verifiedBy });
    }
  },
});

// Delete a hazard
export const deleteHazard = mutation({
  args: { hazardId: v.id("hazards"), userId: v.string() },
  handler: async (ctx, args) => {
    const hazard = await ctx.db.get(args.hazardId);
    if (!hazard) return;
    if (hazard.createdBy === args.userId) {
      await ctx.db.delete(args.hazardId);
    }
  },
});