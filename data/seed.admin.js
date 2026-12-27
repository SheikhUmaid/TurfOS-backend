import "dotenv/config";
import mongoose from "mongoose";
import User from "../models/user.model.js"


async function seedAdmin(){
    try{
      const [name, phone, email, password] = process.argv.slice(2);
        if (!name || !phone || !email || !password) throw new Error("Usage: node data/seed.admin.js <name> <phone> <email> <password>");
      await mongoose.connect(process.env.DATABASE_URL);
        await User.create({ name, phone, email, password, role: "admin" });
        console.log("admin created successfully!")
    }catch (error) {
        console.error("Error seeding amdin:", error);
        process.exitCode = 1;
      } finally {
        await mongoose.disconnect();
      }
}


await seedAdmin();