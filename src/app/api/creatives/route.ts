import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all ad creatives
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const adAccountId = searchParams.get("adAccountId");
    const type = searchParams.get("type");

    const where: Record<string, unknown> = {};
    if (adAccountId) where.adAccountId = adAccountId;
    if (type) where.type = type;

    const creatives = await db.adCreative.findMany({
      where,
      include: {
        _count: {
          select: { ads: true }
        }
      },
      orderBy: { createdAt: "desc" }
    });

    return NextResponse.json({ success: true, data: creatives });
  } catch (error) {
    console.error("Error fetching creatives:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch creatives" },
      { status: 500 }
    );
  }
}

// POST create new ad creative
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      adAccountId,
      name,
      type,
      headline,
      description,
      callToAction,
      mediaUrl,
      thumbnailUrl,
      destinationUrl,
      tags
    } = body;

    if (!adAccountId || !name || !type) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const creative = await db.adCreative.create({
      data: {
        adAccountId,
        name,
        type,
        headline,
        description,
        callToAction,
        mediaUrl,
        thumbnailUrl,
        destinationUrl,
        tags,
        isActive: true
      }
    });

    return NextResponse.json({ success: true, data: creative });
  } catch (error) {
    console.error("Error creating creative:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create creative" },
      { status: 500 }
    );
  }
}
