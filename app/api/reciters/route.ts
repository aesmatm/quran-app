import { NextResponse } from "next/server";

const MP3QURAN_API_BASE = "https://mp3quran.net/api/v3";

export async function GET() {
  try {
    const response = await fetch(`${MP3QURAN_API_BASE}/reciters?language=ar`, {
      headers: {
        "Content-Type": "application/json",
      },
      // Cache for 2 hours (7200 seconds)
      next: { revalidate: 7200 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch reciters: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json(data, {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    });
  } catch (error) {
    console.error("Error fetching reciters:", error);
    return NextResponse.json(
      { error: "Failed to fetch reciters" },
      { status: 500 }
    );
  }
}

