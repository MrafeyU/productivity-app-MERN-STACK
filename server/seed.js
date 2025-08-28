
// seed FIlE TO POPULATE DB WITH SAMPLE DATA
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

import User from "./models/User.js";
import Task from "./models/Task.js";
import Goal from "./models/Goal.js";
import Reminder from "./models/Reminder.js";
import Meeting from "./models/Meeting.js";

dotenv.config();

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Clear collections
    await User.deleteMany();
    await Task.deleteMany();
    await Goal.deleteMany();
    await Reminder.deleteMany();
    await Meeting.deleteMany();

    // Users
    const hashed = await bcrypt.hash("123456", 10);
    const users = await User.insertMany([
      { name: "Rafey", email: "rafey@test.com", password: hashed },
      { name: "Ali", email: "ali@test.com", password: hashed },
      { name: "Sara", email: "sara@test.com", password: hashed },
    ]);

    const [rafey, ali, sara] = users;

    // Tasks (5+ each)
    await Task.insertMany([
      // Rafey
      { title: "Finish UI", description: "Frontend polish", status: "in-progress", progress: 50, dueDate: new Date("2025-09-15"), assignedBy: "Manager", userId: rafey._id },
      { title: "Deploy app", description: "Vercel deployment", status: "completed", progress: 100, dueDate: new Date("2025-09-10"), assignedBy: "Self", userId: rafey._id },
      { title: "Write docs", description: "Documentation", status: "pending", progress: 0, dueDate: new Date("2025-09-20"), assignedBy: "Ali", userId: rafey._id },
      { title: "Design landing page", description: "Landing UI", status: "in-progress", progress: 40, dueDate: new Date("2025-09-18"), assignedBy: "Manager", userId: rafey._id },
      { title: "Fix UI bugs", description: "Frontend fixes", status: "pending", progress: 10, dueDate: new Date("2025-09-19"), assignedBy: "Self", userId: rafey._id },

      // Ali
      { title: "Fix backend APIs", description: "Node.js fixes", status: "in-progress", progress: 40, dueDate: new Date("2025-09-18"), assignedBy: "Manager", userId: ali._id },
      { title: "Test features", description: "QA testing", status: "pending", progress: 0, dueDate: new Date("2025-09-21"), assignedBy: "Rafey", userId: ali._id },
      { title: "Update database schema", description: "MongoDB updates", status: "in-progress", progress: 60, dueDate: new Date("2025-09-17"), assignedBy: "Manager", userId: ali._id },
      { title: "Code review", description: "Review team PRs", status: "pending", progress: 0, dueDate: new Date("2025-09-20"), assignedBy: "Rafey", userId: ali._id },
      { title: "Prepare testing report", description: "QA report", status: "pending", progress: 0, dueDate: new Date("2025-09-22"), assignedBy: "Self", userId: ali._id },

      // Sara
      { title: "Update README", description: "Add API docs", status: "completed", progress: 100, dueDate: new Date("2025-09-12"), assignedBy: "Self", userId: sara._id },
      { title: "Design dashboard", description: "UI design work", status: "in-progress", progress: 60, dueDate: new Date("2025-09-19"), assignedBy: "Manager", userId: sara._id },
      { title: "Create icons", description: "SVG icons", status: "pending", progress: 0, dueDate: new Date("2025-09-18"), assignedBy: "Self", userId: sara._id },
      { title: "Prepare presentation", description: "For client", status: "pending", progress: 0, dueDate: new Date("2025-09-21"), assignedBy: "Manager", userId: sara._id },
      { title: "Finalize dashboard UI", description: "Polish UI", status: "in-progress", progress: 50, dueDate: new Date("2025-09-20"), assignedBy: "Self", userId: sara._id },
    ]);

    // Goals (4 per user)
    await Goal.insertMany([
      { name: "Option 1", value: 25, userId: rafey._id },
      { name: "Option 2", value: 25, userId: rafey._id },
      { name: "Option 3", value: 25, userId: rafey._id },
      { name: "Option 4", value: 25, userId: rafey._id },

      { name: "Option 1", value: 30, userId: ali._id },
      { name: "Option 2", value: 20, userId: ali._id },
      { name: "Option 3", value: 25, userId: ali._id },
      { name: "Option 4", value: 25, userId: ali._id },

      { name: "Option 1", value: 40, userId: sara._id },
      { name: "Option 2", value: 20, userId: sara._id },
      { name: "Option 3", value: 20, userId: sara._id },
      { name: "Option 4", value: 20, userId: sara._id },
    ]);

    // Reminders (5+ each)
    await Reminder.insertMany([
      // Rafey
      { name: "Call with client", date: "19-sep-24 • 12:00PM", userId: rafey._id },
      { name: "Complete UI task", date: "20-sep-24 • 3:00PM", userId: rafey._id },
      { name: "Team standup", date: "21-sep-24 • 10:00AM", userId: rafey._id },
      { name: "Submit report", date: "22-sep-24 • 5:00PM", userId: rafey._id },
      { name: "Review PRs", date: "23-sep-24 • 11:00AM", userId: rafey._id },

      // Ali
      { name: "Update backend API", date: "20-sep-24 • 2:00PM", userId: ali._id },
      { name: "Prepare testing report", date: "21-sep-24 • 4:00PM", userId: ali._id },
      { name: "Client feedback review", date: "22-sep-24 • 11:00AM", userId: ali._id },
      { name: "Team code sync", date: "23-sep-24 • 3:00PM", userId: ali._id },
      { name: "Database backup", date: "24-sep-24 • 9:00AM", userId: ali._id },

      // Sara
      { name: "Finalize dashboard UI", date: "20-sep-24 • 1:00PM", userId: sara._id },
      { name: "Send email updates", date: "21-sep-24 • 3:30PM", userId: sara._id },
      { name: "Create icons", date: "22-sep-24 • 10:00AM", userId: sara._id },
      { name: "Prepare presentation", date: "23-sep-24 • 2:00PM", userId: sara._id },
      { name: "Team review", date: "24-sep-24 • 4:00PM", userId: sara._id },
    ]);

    // Meetings (keep fewer)
    await Meeting.insertMany([
      { title: "Meeting with client", highlight: "with John Smith", time: "10:30 AM", userId: rafey._id },
      { title: "Marketing", highlight: "", time: "12:00 PM", userId: rafey._id },
      { title: "Team sync", highlight: "Backend team", time: "11:00 AM", userId: ali._id },
    ]);

    console.log("✅ Seeded successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Error seeding:", err);
    process.exit(1);
  }
}

seed();
