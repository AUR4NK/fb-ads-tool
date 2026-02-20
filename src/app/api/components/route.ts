import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET components
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const pageId = searchParams.get("pageId");
    const parentId = searchParams.get("parentId");

    if (!pageId) {
      return NextResponse.json(
        { success: false, error: "Page ID is required" },
        { status: 400 }
      );
    }

    const components = await db.websiteComponent.findMany({
      where: {
        pageId,
        parentId: parentId || null
      },
      include: {
        children: {
          orderBy: { order: "asc" }
        }
      },
      orderBy: { order: "asc" }
    });

    return NextResponse.json({ success: true, data: components });
  } catch (error) {
    console.error("Error fetching components:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch components" },
      { status: 500 }
    );
  }
}

// POST create component
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      pageId,
      parentId,
      type,
      category,
      order,
      width,
      padding,
      margin,
      styles,
      customClasses,
      content,
      pixelEvents,
      animation,
      hideOnMobile,
      hideOnDesktop
    } = body;

    if (!pageId || !type) {
      return NextResponse.json(
        { success: false, error: "Page ID and type are required" },
        { status: 400 }
      );
    }

    const component = await db.websiteComponent.create({
      data: {
        pageId,
        parentId,
        type,
        category: category || "content",
        order: order || 0,
        width,
        padding,
        margin,
        styles,
        customClasses,
        content,
        pixelEvents,
        animation,
        hideOnMobile: hideOnMobile || false,
        hideOnDesktop: hideOnDesktop || false
      }
    });

    return NextResponse.json({ success: true, data: component });
  } catch (error) {
    console.error("Error creating component:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create component" },
      { status: 500 }
    );
  }
}

// PUT update component
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...data } = body;

    const component = await db.websiteComponent.update({
      where: { id },
      data
    });

    return NextResponse.json({ success: true, data: component });
  } catch (error) {
    console.error("Error updating component:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update component" },
      { status: 500 }
    );
  }
}

// DELETE component
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Component ID is required" },
        { status: 400 }
      );
    }

    await db.websiteComponent.delete({
      where: { id }
    });

    return NextResponse.json({ success: true, message: "Component deleted" });
  } catch (error) {
    console.error("Error deleting component:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete component" },
      { status: 500 }
    );
  }
}
