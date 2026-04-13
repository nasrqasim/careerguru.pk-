import { MongoClient } from "mongodb";
import bcrypt from "bcrypt";

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);
const dbName = "careerguru";

async function main() {
  try {
    await client.connect();
    console.log("🚀 Connected to MongoDB");
    const db = client.db(dbName);

    // Create Admin User
    const email = "admin@careerguru.pk";
    const password = "admin123";
    const hashedPassword = await bcrypt.hash(password, 10);

    const adminUser = {
      name: "Super Admin",
      email: email,
      password: hashedPassword,
      role: "admin",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Upsert admin user (update if exists, insert if not)
    await db.collection("User").updateOne(
      { email: email },
      { $set: adminUser },
      { upsert: true }
    );

    console.log("✅ Admin user created successfully!");
    console.log("📧 Email:", email);
    console.log("🔑 Password:", password);

  } finally {
    await client.close();
  }
}

main().catch(console.error);
