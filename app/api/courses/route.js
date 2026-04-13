import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  try {
    const courses = await prisma.course.findMany({
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(courses);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch courses" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const data = await req.json();
    const course = await prisma.course.create({
      data: {
        title: data.title,
        platform: data.platform,
        price: data.price,
        level: data.level,
        link: data.link,
        category: data.category,
        imageUrl: data.imageUrl
      }
    });
    return NextResponse.json(course);
  } catch (error) {
    return NextResponse.json({ error: "Failed to create course" }, { status: 500 });
  }
}
