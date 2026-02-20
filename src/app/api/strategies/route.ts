import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all strategies
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const adAccountId = searchParams.get("adAccountId");

    const where: Record<string, unknown> = { isActive: true };
    if (category) where.category = category;
    if (adAccountId) where.adAccountId = adAccountId;

    const strategies = await db.strategy.findMany({
      where,
      orderBy: { createdAt: "desc" }
    });

    return NextResponse.json({ success: true, data: strategies });
  } catch (error) {
    console.error("Error fetching strategies:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch strategies" },
      { status: 500 }
    );
  }
}

// POST create new strategy
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      adAccountId,
      name,
      description,
      category,
      objective,
      budgetAllocation,
      targetingRules,
      biddingStrategy,
      timeline
    } = body;

    if (!name || !objective) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const strategy = await db.strategy.create({
      data: {
        adAccountId: adAccountId || null,
        name,
        description,
        category: category || "general",
        objective,
        budgetAllocation,
        targetingRules,
        biddingStrategy,
        timeline,
        isActive: true
      }
    });

    return NextResponse.json({ success: true, data: strategy });
  } catch (error) {
    console.error("Error creating strategy:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create strategy" },
      { status: 500 }
    );
  }
}
