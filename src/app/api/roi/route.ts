import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// ROI Calculator API
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      budget,
      expectedCTR,
      expectedCPC,
      conversionRate,
      avgOrderValue,
      profitMargin,
      timeframe,
      name
    } = body;

    if (!budget || !expectedCPC) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Calculate projections
    const projectedClicks = Math.round(budget / expectedCPC);
    const projectedConversions = Math.round(projectedClicks * (conversionRate / 100));
    const projectedRevenue = projectedConversions * avgOrderValue;
    const projectedProfit = (projectedRevenue * (profitMargin / 100)) - budget;
    const projectedROI = budget > 0 ? (projectedProfit / budget) * 100 : 0;

    // Calculate additional metrics
    const projectedImpressions = Math.round(projectedClicks / (expectedCTR / 100));
    const projectedCPM = projectedImpressions > 0 ? (budget / projectedImpressions) * 1000 : 0;
    const projectedCPA = projectedConversions > 0 ? budget / projectedConversions : 0;

    // Save projection if name provided
    let savedProjection = null;
    if (name) {
      savedProjection = await db.rOIProjection.create({
        data: {
          name,
          budget,
          expectedROAS: projectedRevenue / budget,
          expectedCTR,
          expectedCPC,
          expectedConversions: projectedConversions,
          productPrice: avgOrderValue,
          profitMargin,
          timeframe: timeframe || "30_days"
        }
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        projections: {
          clicks: projectedClicks,
          impressions: projectedImpressions,
          conversions: projectedConversions,
          revenue: projectedRevenue,
          profit: projectedProfit,
          roi: projectedROI,
          cpm: projectedCPM,
          cpa: projectedCPA,
          roas: projectedRevenue / budget
        },
        savedProjection
      }
    });
  } catch (error) {
    console.error("Error calculating ROI:", error);
    return NextResponse.json(
      { success: false, error: "Failed to calculate ROI" },
      { status: 500 }
    );
  }
}

// GET saved projections
export async function GET() {
  try {
    const projections = await db.rOIProjection.findMany({
      orderBy: { createdAt: "desc" },
      take: 20
    });

    return NextResponse.json({ success: true, data: projections });
  } catch (error) {
    console.error("Error fetching projections:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch projections" },
      { status: 500 }
    );
  }
}
