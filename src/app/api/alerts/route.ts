import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all alerts
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const isRead = searchParams.get("isRead");
    const type = searchParams.get("type");

    const where: Record<string, unknown> = {};
    if (isRead !== null) where.isRead = isRead === "true";
    if (type) where.type = type;

    const alerts = await db.alert.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 50
    });

    return NextResponse.json({ success: true, data: alerts });
  } catch (error) {
    console.error("Error fetching alerts:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch alerts" },
      { status: 500 }
    );
  }
}

// POST create new alert
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, title, message, severity, metadata } = body;

    if (!type || !title || !message) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const alert = await db.alert.create({
      data: {
        type,
        title,
        message,
        severity: severity || "info",
        isRead: false,
        metadata
      }
    });

    return NextResponse.json({ success: true, data: alert });
  } catch (error) {
    console.error("Error creating alert:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create alert" },
      { status: 500 }
    );
  }
}

// PUT mark alert as read
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, isRead } = body;

    const alert = await db.alert.update({
      where: { id },
      data: { isRead }
    });

    return NextResponse.json({ success: true, data: alert });
  } catch (error) {
    console.error("Error updating alert:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update alert" },
      { status: 500 }
    );
  }
}
