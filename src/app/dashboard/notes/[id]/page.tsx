import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { notFound, redirect } from "next/navigation";
import EditNoteForm from "./edit-note-form";

export default async function NoteDetailPage({ params }: { params: { id: string } }) {
    const user = await getCurrentUser();
    if (!user) redirect("/");

    const note = await db.tradeNote.findUnique({
        where: { id: params.id },
    });

    if (!note) notFound();
    if (note.userId !== user.userId) redirect("/dashboard");

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Edit Trade Note</h1>
            <EditNoteForm note={note} />
        </div>
    );
}
