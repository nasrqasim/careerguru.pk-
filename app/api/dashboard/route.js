import { prisma } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    // Get token from cookie or Authorization header
    const token =
      req.cookies.get("token")?.value ||
      req.headers.get("authorization")?.replace("Bearer ", "");

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        assessments: {
          orderBy: { createdAt: "desc" },
          take: 5,
        },
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Get recommended careers based on latest assessment
    let recommendedCareers = [];
    if (user.assessments.length > 0) {
      const latestAssessment = user.assessments[0];
      const careerNames = latestAssessment.recommendedCareers || [];
      if (careerNames.length > 0) {
        recommendedCareers = await prisma.career.findMany({
          where: {
            title: { in: careerNames },
          },
        });
      }
    }

    return NextResponse.json({
      user,
      assessments: user.assessments,
      recommendedCareers,
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
