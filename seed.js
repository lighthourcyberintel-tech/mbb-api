require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Content = require("./models/Content");
const Class = require("./models/Class");
const Schedule = require("./models/Schedule");
const Membership = require("./models/Membership");
const Hours = require("./models/Hours");
const Settings = require("./models/Settings");

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected. Seeding...");

  await Promise.all([
    User.deleteMany(), Content.deleteMany(), Class.deleteMany(),
    Schedule.deleteMany(), Membership.deleteMany(), Hours.deleteMany(), Settings.deleteMany()
  ]);

  // Admin user
  await User.create({ email: "lighthourcyberintel@gmail.com", password: "ChangeMe123!", role: "admin" });

  // Page content
  const contentData = [
    // Home
    { page: "home", section: "hero_heading", value: "Transform Your Body. Elevate Your Mind." },
    { page: "home", section: "hero_subheading", value: "Expert-led fitness classes in Topeka, KS. Join the MBB community and start your journey today." },
    { page: "home", section: "about_heading", value: "Why Mind and Body by Bre?" },
    { page: "home", section: "about_body", value: "At MBB, we believe fitness is more than physical. Our holistic approach combines strength training, cardio, and mindfulness to help you become the best version of yourself." },
    { page: "home", section: "cta_heading", value: "Ready to Get Started?" },
    { page: "home", section: "cta_body", value: "Join our growing community of members who have transformed their lives. Your first step starts here." },
    // About
    { page: "about", section: "hero_heading", value: "About Mind and Body by Bre" },
    { page: "about", section: "hero_subheading", value: "Your journey to a stronger, healthier you starts with the right guide." },
    { page: "about", section: "bio_heading", value: "Meet Abreanna Parker" },
    { page: "about", section: "bio_body", value: "Abreanna Parker is a certified personal trainer and group fitness instructor with a passion for helping people discover their strength. With years of experience in HIIT, body sculpting, and functional fitness, Bre brings energy, expertise, and encouragement to every session." },
    { page: "about", section: "mission_heading", value: "Our Mission" },
    { page: "about", section: "mission_body", value: "To create an inclusive, motivating environment where every person feels empowered to push their limits and achieve their personal best." },
    // Classes
    { page: "classes", section: "hero_heading", value: "Our Classes" },
    { page: "classes", section: "hero_subheading", value: "From high-intensity training to sculpting sessions, find the class that fits your goals." },
    // Schedule
    { page: "schedule", section: "hero_heading", value: "Class Schedule" },
    { page: "schedule", section: "hero_subheading", value: "Find a time that works for you and book your spot today." },
    // Pricing
    { page: "pricing", section: "hero_heading", value: "Simple, Transparent Pricing" },
    { page: "pricing", section: "hero_subheading", value: "Choose the plan that fits your lifestyle. No hidden fees, no long-term contracts." },
    // Contact
    { page: "contact", section: "hero_heading", value: "Get In Touch" },
    { page: "contact", section: "hero_subheading", value: "Have questions? We would love to hear from you. Reach out and we will get back to you shortly." },
  ];
  await Content.insertMany(contentData);

  // Classes
  const classes = await Class.insertMany([
    { name: "HIIT Training", description: "High-intensity interval training that alternates between bursts of intense exercise and brief recovery periods. Burns calories, boosts metabolism, and builds full-body strength.", instructor: "Abreanna Parker", duration: 60, level: "All Levels", capacity: 15 },
    { name: "Body Sculpting", description: "Toning and strengthening the entire body through controlled movements and resistance training. Build lean muscle, improve endurance, and enhance overall body definition.", instructor: "Abreanna Parker", duration: 60, level: "All Levels", capacity: 15 },
    { name: "Personal Training", description: "Custom workout plans tailored to your personal fitness goals. One-on-one coaching for proper form, accountability, and faster results.", instructor: "Abreanna Parker", duration: 60, level: "All Levels", capacity: 1 },
  ]);

  // Schedule
  await Schedule.insertMany([
    { className: "HIIT Training", classId: classes[0]._id, instructor: "Abreanna Parker", dayOfWeek: "Monday", startTime: "11:00 AM", duration: 60, capacity: 15 },
    { className: "Body Sculpting", classId: classes[1]._id, instructor: "Abreanna Parker", dayOfWeek: "Tuesday", startTime: "12:00 PM", duration: 60, capacity: 15 },
    { className: "HIIT Training", classId: classes[0]._id, instructor: "Abreanna Parker", dayOfWeek: "Saturday", startTime: "8:30 AM", duration: 60, capacity: 15 },
  ]);

  // Memberships
  await Membership.insertMany([
    { name: "Drop-In", description: "Single class, no commitment.", price: 15, billingPeriod: "session", features: ["One class of your choice", "No commitment required", "All class types eligible"], sortOrder: 0 },
    { name: "Meet and Greet", description: "Come see what MBB is all about.", price: 5, billingPeriod: "session", features: ["Intro session with Bre", "Tour of the studio", "Q&A about your goals"], sortOrder: 1 },
    { name: "MBB Fit Club", description: "Unlimited group classes, up to 12 per month.", price: 90, billingPeriod: "month", features: ["Up to 12 classes per month", "HIIT and Body Sculpting included", "Community access", "Progress tracking"], isFeatured: true, sortOrder: 2 },
    { name: "Personal Training 2x/week", description: "Two personal training sessions per week.", price: 400, billingPeriod: "month", features: ["8 sessions per month", "Custom workout plan", "Nutrition guidance", "Direct access to Bre"], sortOrder: 3 },
    { name: "Personal Training 3x/week", description: "Three personal training sessions per week.", price: 600, billingPeriod: "month", features: ["12 sessions per month", "Custom workout plan", "Nutrition guidance", "Priority scheduling"], sortOrder: 4 },
    { name: "Personal Training 4x/week", description: "Four personal training sessions per week.", price: 800, billingPeriod: "month", features: ["16 sessions per month", "Fully custom program", "Nutrition and lifestyle coaching", "Priority scheduling"], sortOrder: 5 },
  ]);

  // Hours
  await Hours.insertMany([
    { day: "Monday", open: "9:00 AM", close: "7:00 PM", sortOrder: 1 },
    { day: "Tuesday", open: "9:00 AM", close: "7:00 PM", sortOrder: 2 },
    { day: "Wednesday", open: "9:00 AM", close: "7:00 PM", sortOrder: 3 },
    { day: "Thursday", open: "9:00 AM", close: "7:00 PM", sortOrder: 4 },
    { day: "Friday", open: "9:00 AM", close: "6:00 PM", sortOrder: 5 },
    { day: "Saturday", open: "8:00 AM", close: "2:00 PM", sortOrder: 6 },
    { day: "Sunday", isClosed: true, sortOrder: 7 },
  ]);

  // Settings
  await Settings.insertMany([
    { key: "studio_name", value: "Mind and Body by Bre", label: "Studio Name" },
    { key: "studio_email", value: "abreparker923@gmail.com", label: "Studio Email" },
    { key: "studio_phone", value: "(555) 000-0000", label: "Studio Phone" },
    { key: "studio_address", value: "534 S Kansas Ave, Suite 110, Topeka, KS", label: "Studio Address" },
    { key: "studio_website", value: "studio1108.org", label: "Studio Website" },
    { key: "instagram_url", value: "", label: "Instagram URL" },
    { key: "facebook_url", value: "", label: "Facebook URL" },
  ]);

  console.log("Seed complete.");
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
