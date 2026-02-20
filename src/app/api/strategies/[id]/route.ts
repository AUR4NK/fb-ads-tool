import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET single strategy
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const strategy = await db.strategy.findUnique({
      where: { id },
      include: {
        adAccount: {
          select: { name: true, currency: true }
        }
      }
    });

    if (!strategy) {
      return NextResponse.json(
        { success: false, error: "Strategy not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: strategy });
  } catch (error) {
    console.error("Error fetching strategy:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch strategy" },
      { status: 500 }
    );
  }
}

// PUT update strategy
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const strategy = await db.strategy.update({
      where: { id },
      data: body
    });

    return NextResponse.json({ success: true, data: strategy });
  } catch (error) {
    console.error("Error updating strategy:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update strategy" },
      { status: 500 }
    );
  }
}

// DELETE strategy
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await db.strategy.delete({
      where: { id }
    });

    return NextResponse.json({ success: true, message: "Strategy deleted" });
  } catch (error) {
    console.error("Error deleting strategy:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete strategy" },
      { status: 500 }
    );
  }
}
