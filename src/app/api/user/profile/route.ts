import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { z } from 'zod';

const updateProfileSchema = z.object({
    name: z.string().min(2).optional(),
    email: z.string().email().optional(),
});

export async function PUT(request: Request) {
    try {
        const userPayload = await getCurrentUser();
        if (!userPayload) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { name, email } = updateProfileSchema.parse(body);

        // If email is changed, check if it's already taken
        if (email) {
            const existing = await db.user.findUnique({ where: { email } });
            if (existing && existing.id !== userPayload.userId) {
                return NextResponse.json({ error: 'Email already in use' }, { status: 400 });
            }
        }

        const updatedUser = await db.user.update({
            where: { id: userPayload.userId },
            data: {
                ...(name && { name }),
                ...(email && { email }),
            },
            select: { id: true, email: true, name: true, createdAt: true },
        });

        return NextResponse.json({ user: updatedUser });

    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: (error as z.ZodError).errors }, { status: 400 });
        }
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function GET() {
    const userPayload = await getCurrentUser();
    if (!userPayload) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await db.user.findUnique({
        where: { id: userPayload.userId },
        select: { id: true, email: true, name: true, createdAt: true },
    });

    return NextResponse.json({ user });
}
