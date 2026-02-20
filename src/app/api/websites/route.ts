import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET all websites
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const adAccountId = searchParams.get("adAccountId");
    const status = searchParams.get("status");

    const where: Record<string, unknown> = {};
    if (adAccountId) where.adAccountId = adAccountId;
    if (status) where.status = status;

    const websites = await db.website.findMany({
      where,
      include: {
        _count: {
          select: { pages: true }
        },
        pages: {
          select: { id: true, name: true, slug: true, isHomepage: true }
        }
      },
      orderBy: { updatedAt: "desc" }
    });

    return NextResponse.json({ success: true, data: websites });
  } catch (error) {
    console.error("Error fetching websites:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch websites" },
      { status: 500 }
    );
  }
}

// POST create new website
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      adAccountId,
      name,
      description,
      domain,
      subdomain,
      primaryColor,
      secondaryColor,
      fontFamily
    } = body;

    if (!name) {
      return NextResponse.json(
        { success: false, error: "Website name is required" },
        { status: 400 }
      );
    }

    const website = await db.website.create({
      data: {
        adAccountId,
        name,
        description,
        domain,
        subdomain: subdomain || name.toLowerCase().replace(/\s+/g, "-"),
        primaryColor: primaryColor || "#3B82F6",
        secondaryColor: secondaryColor || "#1E40AF",
        fontFamily: fontFamily || "Inter",
        status: "draft",
        pages: {
          create: {
            name: "Home",
            slug: "/",
            title: name,
            isHomepage: true
          }
        }
      },
      include: {
        pages: true
      }
    });

    return NextResponse.json({ success: true, data: website });
  } catch (error) {
    console.error("Error creating website:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create website" },
      { status: 500 }
    );
  }
}
