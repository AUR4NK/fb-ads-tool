import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET single ad account
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const account = await db.adAccount.findUnique({
      where: { id },
      include: {
        campaigns: {
          orderBy: { createdAt: "desc" },
          take: 10
        },
        adCreatives: {
          orderBy: { createdAt: "desc" },
          take: 10
        },
        strategies: true,
        automatedRules: true,
        _count: {
          select: { campaigns: true, adCreatives: true }
        }
      }
    });

    if (!account) {
      return NextResponse.json(
        { success: false, error: "Ad account not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: account });
  } catch (error) {
    console.error("Error fetching ad account:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch ad account" },
      { status: 500 }
    );
  }
}

// PUT update ad account
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const account = await db.adAccount.update({
      where: { id },
      data: {
        ...body,
        totalSpent: body.totalSpent ? parseFloat(body.totalSpent) : undefined,
        totalRevenue: body.totalRevenue ? parseFloat(body.totalRevenue) : undefined,
      }
    });

    return NextResponse.json({ success: true, data: account });
  } catch (error) {
    console.error("Error updating ad account:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update ad account" },
      { status: 500 }
    );
  }
}

// DELETE ad account
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await db.adAccount.delete({
      where: { id }
    });

    return NextResponse.json({ success: true, message: "Ad account deleted" });
  } catch (error) {
    console.error("Error deleting ad account:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete ad account" },
      { status: 500 }
    );
  }
}
