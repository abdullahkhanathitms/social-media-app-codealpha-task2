const User = require("../models/User");
const Post = require("../models/Post");
const Comment = require("../models/Comment");
const Follow = require("../models/Follow");
const Notification = require("../models/Notification");

const SEED_USERS = [
  { customId: "u1", username: "abdullah", email: "abdullah@sastagram.dev", password: "password123", name: "Abdullah Khan", profileImage: "https://i.pravatar.cc/300?img=68", bio: "Full-Stack & CMS Developer. Building Sastagram for fun.", website: "abdullah.dev", followers: 0, following: 0, verified: true, isCurrentUser: true },
  { customId: "u2", username: "alexjohn", email: "alex@sastagram.dev", password: "password123", name: "Alex Johnson", profileImage: "https://i.pravatar.cc/300?img=12", bio: "Landscape photographer 🏔️ | Based in Denver", website: "alexjohn.photo", followers: 18200, following: 214, verified: true },
  { customId: "u3", username: "sarah.codes", email: "sarah@sastagram.dev", password: "password123", name: "Sarah Malik", profileImage: "https://i.pravatar.cc/300?img=47", bio: "Frontend engineer. Coffee-powered.", website: "sarahcodes.dev", followers: 5600, following: 512, verified: false },
  { customId: "u4", username: "daniel_ux", email: "daniel@sastagram.dev", password: "password123", name: "Daniel Osei", profileImage: "https://i.pravatar.cc/300?img=15", bio: "Product designer @ a startup you've never heard of", website: "", followers: 3120, following: 180, verified: false },
  { customId: "u5", username: "emma.travels", email: "emma@sastagram.dev", password: "password123", name: "Emma Wright", profileImage: "https://i.pravatar.cc/300?img=32", bio: "48 countries and counting ✈️", website: "emmawright.travel", followers: 41200, following: 892, verified: true },
  { customId: "u6", username: "michael.k", email: "michael@sastagram.dev", password: "password123", name: "Michael Kim", profileImage: "https://i.pravatar.cc/300?img=51", bio: "Street food is the best food.", website: "", followers: 980, following: 340, verified: false },
  { customId: "u7", username: "sophia.arts", email: "sophia@sastagram.dev", password: "password123", name: "Sophia Rossi", profileImage: "https://i.pravatar.cc/300?img=44", bio: "Illustrator & ceramicist 🎨", website: "sophiarossi.art", followers: 9800, following: 267, verified: false },
  { customId: "u8", username: "james.builds", email: "james@sastagram.dev", password: "password123", name: "James Carter", profileImage: "https://i.pravatar.cc/300?img=59", bio: "Woodworking, slowly.", website: "", followers: 1450, following: 120, verified: false },
  { customId: "u9", username: "olivia.runs", email: "olivia@sastagram.dev", password: "password123", name: "Olivia Bennett", profileImage: "https://i.pravatar.cc/300?img=29", bio: "Marathoner. Currently training for Boston.", website: "", followers: 6700, following: 431, verified: false },
  { customId: "u10", username: "alexsmith", email: "alexsmith@sastagram.dev", password: "password123", name: "Alex Smith", profileImage: "https://i.pravatar.cc/300?img=14", bio: "Motion designer", website: "", followers: 2200, following: 199, verified: false },
  { customId: "u11", username: "priya.eats", email: "priya@sastagram.dev", password: "password123", name: "Priya Nair", profileImage: "https://i.pravatar.cc/300?img=25", bio: "Home cook documenting every recipe.", website: "priyaeats.kitchen", followers: 15300, following: 654, verified: true },
  { customId: "u12", username: "leo.codes", email: "leo@sastagram.dev", password: "password123", name: "Leo Fischer", profileImage: "https://i.pravatar.cc/300?img=53", bio: "Backend dev, occasional hiker", website: "", followers: 870, following: 90, verified: false }
];

const SEED_POSTS = [
  { customId: "p1", userId: "u2", image: "https://picsum.photos/id/1015/900/1100", caption: "Golden hour in the valley. Worth the 4am wake up call ⛰️", likes: 1248, createdAt: new Date("2026-08-17T06:00:00Z") },
  { customId: "p2", userId: "u3", image: "https://picsum.photos/id/1050/900/900", caption: "Shipped a redesign this week. New portfolio soon 👀", likes: 842, createdAt: new Date("2026-08-17T04:30:00Z") },
  { customId: "p3", userId: "u5", image: "https://picsum.photos/id/1016/900/1125", caption: "Somewhere over the Atlas mountains 🌍", likes: 3021, createdAt: new Date("2026-08-16T22:00:00Z") },
  { customId: "p4", userId: "u7", image: "https://picsum.photos/id/1025/900/900", caption: "New mugs, fresh off the kiln 🏺", likes: 654, createdAt: new Date("2026-08-16T19:15:00Z") },
  { customId: "p5", userId: "u6", image: "https://picsum.photos/id/1080/900/1000", caption: "Best street tacos I've had all year, no contest.", likes: 511, createdAt: new Date("2026-08-16T15:40:00Z") },
  { customId: "p6", userId: "u9", image: "https://picsum.photos/id/1015/900/700", caption: "18 miles down, 8 to go. Boston, here we come 🏃", likes: 1975, createdAt: new Date("2026-08-16T11:05:00Z") },
  { customId: "p7", userId: "u11", image: "https://picsum.photos/id/292/900/900", caption: "Sunday dal makhani, simmered for 6 hours 🍲", likes: 2210, createdAt: new Date("2026-08-15T18:20:00Z") },
  { customId: "p8", userId: "u4", image: "https://picsum.photos/id/1069/900/1125", caption: "Wireframes to pixels. Case study dropping next week.", likes: 733, createdAt: new Date("2026-08-15T13:00:00Z") }
];

const SEED_COMMENTS = [
  { customId: "c1", postId: "p1", userId: "u5", text: "This looks amazing 🔥", createdAt: new Date("2026-08-17T06:20:00Z") },
  { customId: "c2", postId: "p1", userId: "u4", text: "Great shot!", createdAt: new Date("2026-08-17T06:45:00Z") },
  { customId: "c3", postId: "p1", userId: "u9", text: "Where is this exactly? Need to add it to my list", createdAt: new Date("2026-08-17T07:02:00Z") },
  { customId: "c4", postId: "p1", userId: "u3", text: "The colors on this are unreal", createdAt: new Date("2026-08-17T07:30:00Z") },
  { customId: "c5", postId: "p2", userId: "u1", text: "Can't wait to see it live", createdAt: new Date("2026-08-17T05:00:00Z") },
  { customId: "c6", postId: "p2", userId: "u10", text: "The typography choices 👌", createdAt: new Date("2026-08-17T05:20:00Z") },
  { customId: "c7", postId: "p3", userId: "u2", text: "Bucket list destination right here", createdAt: new Date("2026-08-16T22:40:00Z") },
  { customId: "c8", postId: "p4", userId: "u1", text: "Need one of these on my desk", createdAt: new Date("2026-08-16T19:50:00Z") },
  { customId: "c9", postId: "p5", userId: "u12", text: "Now I'm hungry, thanks for that", createdAt: new Date("2026-08-16T16:10:00Z") },
  { customId: "c10", postId: "p6", userId: "u1", text: "You've got this! 💪", createdAt: new Date("2026-08-16T11:30:00Z") },
  { customId: "c11", postId: "p7", userId: "u6", text: "Recipe please!!", createdAt: new Date("2026-08-15T18:45:00Z") },
  { customId: "c12", postId: "p8", userId: "u3", text: "Following this project closely", createdAt: new Date("2026-08-15T13:20:00Z") }
];

const SEED_FOLLOWING = [];

const SEED_NOTIFICATIONS = [
  { customId: "n1", type: "like", userId: "u3", recipientId: "u1", postId: "p2", createdAt: new Date("2026-08-17T08:10:00Z") },
  { customId: "n2", type: "comment", userId: "u4", recipientId: "u1", postId: "p1", text: "Great shot!", createdAt: new Date("2026-08-17T07:45:00Z") },
  { customId: "n3", type: "follow", userId: "u7", recipientId: "u1", createdAt: new Date("2026-08-17T06:55:00Z") },
  { customId: "n4", type: "like", userId: "u6", recipientId: "u1", postId: "p1", createdAt: new Date("2026-08-17T06:30:00Z") },
  { customId: "n5", type: "comment", userId: "u9", recipientId: "u1", postId: "p2", text: "Love this direction", createdAt: new Date("2026-08-16T21:00:00Z") }
];

async function seedData() {
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log("🌱 Seeding initial MongoDB collections...");
      for (const u of SEED_USERS) {
        await User.create(u);
      }
      await Post.insertMany(SEED_POSTS);
      await Comment.insertMany(SEED_COMMENTS);
      await Notification.insertMany(SEED_NOTIFICATIONS);
      console.log("✅ Seeded users, posts, comments, notifications successfully!");
    } else {
      console.log(`ℹ️ MongoDB already has ${userCount} users. Skipping seeder.`);
    }
  } catch (err) {
    console.error("⚠️ Error seeding database:", err.message);
  }
}

module.exports = seedData;
