import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET single website
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const website = await db.website.findUnique({
      where: { id },
      include: {
        pages: {
          include: {
            components: {
              orderBy: { order: "asc" }
            }
          }
        },
        adAccount: {
          select: { name: true }
        }
      }
    });

    if (!website) {
      return NextResponse.json(
        { success: false, error: "Website not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: website });
  } catch (error) {
    console.error("Error fetching website:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch website" },
      { status: 500 }
    );
  }
}

// PUT update website
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const website = await db.website.update({
      where: { id },
      data: {
        ...body,
        publishedAt: body.status === "published" ? new Date() : undefined
      }
    });

    return NextResponse.json({ success: true, data: website });
  } catch (error) {
    console.error("Error updating website:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update website" },
      { status: 500 }
    );
  }
}

// DELETE website
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await db.website.delete({
      where: { id }
    });

    return NextResponse.json({ success: true, message: "Website deleted" });
  } catch (error) {
    console.error("Error deleting website:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete website" },
      { status: 500 }
    );
  }
}
