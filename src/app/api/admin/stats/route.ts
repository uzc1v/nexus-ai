import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth";
import prisma from "@/lib/database/prisma";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true },
    });

    if (user?.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const [usersCount, conversationsCount, usageCount, documentsCount, recentUsers] =
      await Promise.all([
        prisma.user.count(),
        prisma.conversation.count(),
        prisma.usageRecord.count(),
        prisma.document.count(),
        prisma.user.findMany({
          orderBy: { createdAt: "desc" },
          take: 20,
          select: {
            id: true,
            name: true,
            email: true,
            plan: true,
            role: true,
            createdAt: true,
          },
        }),
      ]);

    return NextResponse.json({
      stats: {
        users: usersCount,
        conversations: conversationsCount,
        usage: usageCount,
        documents: documentsCount,
      },
      users: recentUsers,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
