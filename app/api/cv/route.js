import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import jwt from "jsonwebtoken";

// Helper to authenticate user from token cookie or header
async function getUser(req) {
  let token = req.cookies.get("token")?.value;
  if (!token) {
    const authHeader = req.headers.get("Authorization");
    token = authHeader?.split(" ")[1];
  }
  
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret");
    return decoded; // { userId, email, role }
  } catch (err) {
    return null;
  }
}

export async function GET(req) {
  const user = await getUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const resume = await prisma.resume.findUnique({
      where: { userId: user.userId }
    });

    if (!resume) {
      return NextResponse.json({ data: null, message: "No CV found" }, { status: 404 });
    }

    return NextResponse.json({ data: resume.data }, { status: 200 });
  } catch (error) {
    console.error("Fetch CV Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req) {
  const user = await getUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { data } = await req.json();

    if (!data) {
      return NextResponse.json({ error: "No CV data provided" }, { status: 400 });
    }

    // Upsert acts as both Create (Save) and Update!
    const resume = await prisma.resume.upsert({
      where: { userId: user.userId },
      update: { data },
      create: {
        userId: user.userId,
        data,
      }
    });

    return NextResponse.json({ success: true, message: "CV Saved!", resumeId: resume.id }, { status: 200 });
  } catch (error) {
    console.error("Save CV Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
