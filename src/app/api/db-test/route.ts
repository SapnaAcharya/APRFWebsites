
import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

type DatabaseTestResult = {
  connected: bigint;
};

export async function GET() {
  try {
    await prisma.$connect();

    const result = await prisma.$queryRaw<DatabaseTestResult[]>`
      SELECT 1 AS connected
    `;

    return NextResponse.json({
      success: true,
      message: "Prisma connected to SQLite successfully!",
      database: result.map((row) => ({
        connected: Number(row.connected),
      })),
    });
  } catch (error) {
    console.error("Database connection error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Database connection failed",
      },
      { status: 500 }
    );
  }
}
