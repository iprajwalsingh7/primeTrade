import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { z } from "zod";

const createNoteSchema = z.object({
    title: z.string().min(1),
    content: z.string(),
    status: z.string().default("Draft"),
});

export async function GET() {
    const user = await getCurrentUser();
    if (!user) return new NextResponse("Unauthorized", { status: 401 });

    const notes = await db.tradeNote.findMany({
        where: { userId: user.userId },
        orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(notes);
}

export async function POST(req: Request) {
    const user = await getCurrentUser();
    if (!user) return new NextResponse("Unauthorized", { status: 401 });

    try {
        const body = await req.json();
        const { title, content, status } = createNoteSchema.parse(body);

        const note = await db.tradeNote.create({
            data: {
                title,
                content,
                status,
                userId: user.userId,
            },
        });

        return NextResponse.json(note, { status: 201 });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.errors }, { status: 400 });
        }
        return NextResponse.json({ error: 'Internal Server Error', details: (error as Error).message }, { status: 500 });
    }
}
