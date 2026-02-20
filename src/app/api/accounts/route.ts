import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all ad accounts
export async function GET() {
  try {
    const accounts = await db.adAccount.findMany({
      include: {
        _count: {
          select: { campaigns: true, adCreatives: true, strategies: true }
        }
      },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json({ success: true, data: accounts });
  } catch (error) {
    console.error("Error fetching ad accounts:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch ad accounts" },
      { status: 500 }
    );
  }
}

// POST create new ad account
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, accountId, accessToken, currency, timezone } = body;

    if (!name || !accountId || !accessToken) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const account = await db.adAccount.create({
      data: {
        name,
        accountId,
        accessToken, // In production, encrypt this!
        currency: currency || "USD",
        timezone: timezone || "Asia/Jakarta",
        status: "active",
      }
    });

    return NextResponse.json({ success: true, data: account });
  } catch (error) {
    console.error("Error creating ad account:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create ad account" },
      { status: 500 }
    );
  }
}
