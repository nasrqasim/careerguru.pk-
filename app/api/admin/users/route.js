import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import jwt from "jsonwebtoken";

// Extracted admin verifier
async function verifyAdmin(req) {
  let token = req.cookies.get("token")?.value;
  if (!token) {
    const authHeader = req.headers.get("Authorization");
    token = authHeader?.split(" ")[1];
  }
  if (!token) return false;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback_secret");
    return decoded.role === "admin";
  } catch (err) {
    return false;
  }
}

export async function GET(req) {
  const isAdmin = await verifyAdmin(req);
  if (!isAdmin) {
    return NextResponse.json({ error: "Access Denied. Admins Only." }, { status: 403 });
  }

  try {
    // Fetch users with their resume metadata
    const users = await prisma.user.findMany({
      include: {
        resume: {
          select: {
            id: true,
            updatedAt: true,
            createdAt: true,
            data: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ users }, { status: 200 });
  } catch (error) {
    console.error("Admin Fetch Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
