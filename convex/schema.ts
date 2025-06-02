import { defineSchema, defineTable, } from "convex/server";
import { v } from 'convex/values';

export default defineSchema({
  hazards: defineTable({
    type: v.string(),
    location: v.object({
      lat: v.number(),
      lng: v.number(),
    }),
    verifiedBy: v.array(v.string()),
    createdBy: v.string(),
    createdAt: v.number(),
  }).index("by_createdBy", ["createdBy"]),
  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
    fullName: v.string(),
    imageUrl: v.string(),
    isSubscribed: v.boolean(),
    createdAt: v.number(),
  }).index("by_clerk_id", ["clerkId"]),
});