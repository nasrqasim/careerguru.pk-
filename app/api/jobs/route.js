import { prisma } from "@/lib/db";
import { fallbackJobs } from "@/lib/data";
import { NextResponse } from "next/server";

// GET - List all jobs
export async function GET() {
  try {
    const jobs = await prisma.job.findMany({
      orderBy: { createdAt: "desc" },
    });
    // Even if DB is connected, if it's empty, we can still show fallbacks for dev
    if (jobs.length > 0) return NextResponse.json(jobs);
    return NextResponse.json(fallbackJobs);
  } catch (error) {
    return NextResponse.json(fallbackJobs);
  }
}

// POST - Create a new job
export async function POST(req) {
  try {
    const body = await req.json();
    const job = await prisma.job.create({
      data: body,
    });
    return NextResponse.json(job);
  } catch (error) {
    return NextResponse.json({ error: "Failed to create job" }, { status: 500 });
  }
}

// PUT - Update a job
export async function PUT(req) {
  try {
    const body = await req.json();
    const { id, ...data } = body;
    const updatedJob = await prisma.job.update({
      where: { id },
      data,
    });
    return NextResponse.json(updatedJob);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update job" }, { status: 500 });
  }
}

// DELETE - Remove a job
export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    await prisma.job.delete({ where: { id } });
    return NextResponse.json({ message: "Job deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete job" }, { status: 500 });
  }
}
