import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    // ----------------------------------------------------
    // TEST 1: MongoDB Native Driver Connection
    // ----------------------------------------------------
    const client = await clientPromise;
    const db = client.db("careerguru");
    
    // Insert a debug document
    const testDoc = { 
      action: "Atlas Verification Test", 
      time: new Date(), 
      environment: "Cloud Migration",
    };
    
    await db.collection("system_logs").insertOne(testDoc);
    
    // Read the document back
    const storedLogs = await db.collection("system_logs").find({}).sort({ _id: -1 }).limit(1).toArray();

    // ----------------------------------------------------
    // TEST 2: Prisma ORM Connection (What the underlying app uses)
    // ----------------------------------------------------
    // Since Prisma relies on the DATABASE_URL that we mapped to the Atlas cluster,
    // we should fetch a record via Prisma to prove the entire REST API is migrated.
    const userCount = await prisma.user.count();

    return NextResponse.json({
      success: true,
      message: "Successfully connected directly to MongoDB Atlas! Local Compass has been abandoned.",
      data: {
        driverTest: {
          inserted: testDoc,
          retrieved: storedLogs[0],
          status: "PASSED (Native Driver)",
        },
        prismaTest: {
          totalUsersInAtlas: userCount,
          status: "PASSED (Prisma ORM)",
        }
      }
    }, { status: 200 });

  } catch (error) {
    console.error("MongoDB Atlas Connection Failed:", error);
    return NextResponse.json({
      success: false,
      message: "Database connection failed",
      error: error.message
    }, { status: 500 });
  }
}
