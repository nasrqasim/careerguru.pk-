import { prisma } from "@/lib/db";
import { fallbackQuizQuestions, fallbackCareers } from "@/lib/data";
import { NextResponse } from "next/server";

// GET /api/quiz — Return all quiz questions ordered
export async function GET() {
  try {
    const questions = await prisma.quizQuestion.findMany({
      orderBy: { order: "asc" },
    });
    if (questions.length > 0) return NextResponse.json(questions);
    return NextResponse.json(fallbackQuizQuestions);
  } catch (error) {
    return NextResponse.json(fallbackQuizQuestions);
  }
}

// POST /api/quiz — Submit quiz answers and get AI-based career recommendations
export async function POST(req) {
  try {
    const body = await req.json();
    const { responses, userId } = body;

    if (!responses || !Array.isArray(responses) || responses.length === 0) {
      return NextResponse.json(
        { error: "No responses provided" },
        { status: 400 }
      );
    }

    // ──────────────────────────────────────────────
    // AI-based Scoring Logic
    // ──────────────────────────────────────────────
    const traitScores = {};
    responses.forEach((r, index) => {
      const traits = r.selectedOption?.careerTraits || [];
      // Later questions get slightly more weight (1.0 to 1.5)
      const weight = 1 + (index / responses.length) * 0.5;
      traits.forEach((trait) => {
        traitScores[trait] = (traitScores[trait] || 0) + weight;
      });
    });

    // Sort categories by score
    const sortedCategories = Object.entries(traitScores)
      .sort(([, a], [, b]) => b - a)
      .map(([category, score]) => ({ category, score: Math.round(score * 10) / 10 }));

    // Get top 2 categories
    const topCategories = sortedCategories.slice(0, 2).map((c) => c.category);

    // Try fetching careers from DB, else use fallback
    let allCareers;
    try {
      allCareers = await prisma.career.findMany({
        where: { category: { in: topCategories } },
      });
      if (allCareers.length === 0) throw new Error("empty");
    } catch {
      allCareers = fallbackCareers.filter((c) => topCategories.includes(c.category));
    }

    // Score each career
    const scoredCareers = allCareers.map((career) => ({
      ...career,
      matchScore: traitScores[career.category] || 0,
    }));

    // Sort by match score and take top 3
    const topCareers = scoredCareers
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 3);

    // Save assessment if userId provided and DB is available
    if (userId) {
      try {
        await prisma.assessment.create({
          data: {
            userId,
            responses: responses,
            scores: traitScores,
            recommendedCareers: topCareers.map((c) => c.title),
          },
        });
      } catch {
        // DB not connected — that's fine, just don't save
      }
    }

    return NextResponse.json({
      scores: sortedCategories,
      topCategories,
      recommendedCareers: topCareers,
      totalQuestions: responses.length,
    });
  } catch (error) {
    console.error("Quiz submission error:", error);
    return NextResponse.json(
      { error: "Failed to process quiz" },
      { status: 500 }
    );
  }
}
