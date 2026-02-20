import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET single creative
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const creative = await db.adCreative.findUnique({
      where: { id },
      include: {
        adAccount: {
          select: { name: true, currency: true }
        },
        ads: {
          include: {
            adSet: {
              include: {
                campaign: {
                  select: { name: true, status: true }
                }
              }
            }
          }
        }
      }
    });

    if (!creative) {
      return NextResponse.json(
        { success: false, error: "Creative not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: creative });
  } catch (error) {
    console.error("Error fetching creative:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch creative" },
      { status: 500 }
    );
  }
}

// PUT update creative
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const creative = await db.adCreative.update({
      where: { id },
      data: body
    });

    return NextResponse.json({ success: true, data: creative });
  } catch (error) {
    console.error("Error updating creative:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update creative" },
      { status: 500 }
    );
  }
}

// DELETE creative
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await db.adCreative.delete({
      where: { id }
    });

    return NextResponse.json({ success: true, message: "Creative deleted" });
  } catch (error) {
    console.error("Error deleting creative:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete creative" },
      { status: 500 }
    );
  }
}
