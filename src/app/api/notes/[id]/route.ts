import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { z } from "zod";

const updateNoteSchema = z.object({
    title: z.string().min(1).optional(),
    content: z.string().optional(),
    status: z.string().optional(),
});

export async function GET(
    req: Request,
    { params }: { params: { id: string } }
) {
    const user = await getCurrentUser();
    if (!user) return new NextResponse("Unauthorized", { status: 401 });

    const note = await db.tradeNote.findUnique({
        where: { id: params.id },
    });

    if (!note) return new NextResponse("Not Found", { status: 404 });

    if (note.userId !== user.userId) {
        return new NextResponse("Forbidden", { status: 403 });
    }

    return NextResponse.json(note);
}

export async function PATCH(
    req: Request,
    { params }: { params: { id: string } }
) {
    const user = await getCurrentUser();
    if (!user) return new NextResponse("Unauthorized", { status: 401 });

    try {
        const body = await req.json();
        const { title, content, status } = updateNoteSchema.parse(body);

        const note = await db.tradeNote.findUnique({
            where: { id: params.id },
        });

        if (!note) return new NextResponse("Not Found", { status: 404 });

        if (note.userId !== user.userId) {
            return new NextResponse("Forbidden", { status: 403 });
        }

        const updatedNote = await db.tradeNote.update({
            where: { id: params.id },
            data: {
                title,
                content,
                status,
            },
        });

        return NextResponse.json(updatedNote);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.errors }, { status: 400 });
        }
        return new NextResponse("Internal Error", { status: 500 });
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: { id: string } }
) {
    const user = await getCurrentUser();
    if (!user) return new NextResponse("Unauthorized", { status: 401 });

    const note = await db.tradeNote.findUnique({
        where: { id: params.id },
    });

    if (!note) return new NextResponse("Not Found", { status: 404 });

    if (note.userId !== user.userId) {
        return new NextResponse("Forbidden", { status: 403 });
    }

    await db.tradeNote.delete({
        where: { id: params.id },
    });

    return new NextResponse(null, { status: 204 });
}
