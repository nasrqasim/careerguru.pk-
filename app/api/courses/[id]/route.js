import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function DELETE(req, { params }) {
  try {
    const { id } = params;
    await prisma.course.delete({
      where: { id }
    });
    return NextResponse.json({ message: "Course deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete course" }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    const { id } = params;
    const data = await req.json();
    const course = await prisma.course.update({
      where: { id },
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
    return NextResponse.json({ error: "Failed to update course" }, { status: 500 });
  }
}
