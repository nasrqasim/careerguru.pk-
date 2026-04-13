import { prisma } from "@/lib/db";
import { fallbackMentors } from "@/lib/data";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const mentors = await prisma.mentor.findMany();
    if (mentors.length > 0) return NextResponse.json(mentors);
    return NextResponse.json(fallbackMentors);
  } catch (error) {
    return NextResponse.json(fallbackMentors);
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const mentor = await prisma.mentor.create({
      data: body,
    });
    return NextResponse.json(mentor);
  } catch (error) {
    return NextResponse.json({ error: "Failed to create mentor" }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const body = await req.json();
    const { id, ...data } = body;
    const updated = await prisma.mentor.update({
      where: { id },
      data,
    });
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update mentor" }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    await prisma.mentor.delete({ where: { id } });
    return NextResponse.json({ message: "Mentor deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete mentor" }, { status: 500 });
  }
}
