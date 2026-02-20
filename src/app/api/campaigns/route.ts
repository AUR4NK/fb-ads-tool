import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all campaigns
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const adAccountId = searchParams.get("adAccountId");
    const status = searchParams.get("status");

    const where: Record<string, unknown> = {};
    if (adAccountId) where.adAccountId = adAccountId;
    if (status) where.status = status;

    const campaigns = await db.campaign.findMany({
      where,
      include: {
        adAccount: {
          select: { name: true, currency: true }
        },
        adSets: {
          include: {
            _count: { select: { ads: true } }
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });

    return NextResponse.json({ success: true, data: campaigns });
  } catch (error) {
    console.error("Error fetching campaigns:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch campaigns" },
      { status: 500 }
    );
  }
}

// POST create new campaign
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      adAccountId,
      name,
      objective,
      budgetType,
      budgetAmount,
      startDate,
      endDate,
      targetAudience
    } = body;

    if (!adAccountId || !name || !objective || !budgetAmount) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const campaign = await db.campaign.create({
      data: {
        adAccountId,
        name,
        objective,
        status: "draft",
        budgetType: budgetType || "daily",
        budgetAmount: parseFloat(budgetAmount),
        startDate: startDate ? new Date(startDate) : null,
        endDate: endDate ? new Date(endDate) : null,
        targetAudience,
      }
    });

    return NextResponse.json({ success: true, data: campaign });
  } catch (error) {
    console.error("Error creating campaign:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create campaign" },
      { status: 500 }
    );
  }
}
