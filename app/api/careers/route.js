import { prisma } from "@/lib/db";
import { fallbackCareers } from "@/lib/data";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const careers = await prisma.career.findMany();
    if (careers.length > 0) return NextResponse.json(careers);
    return NextResponse.json(fallbackCareers);
  } catch (error) {
    return NextResponse.json(fallbackCareers);
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const career = await prisma.career.create({
      data: body,
    });
    return NextResponse.json(career);
  } catch (error) {
    return NextResponse.json({ error: "Failed to create career" }, { status: 500 });
  }
}
