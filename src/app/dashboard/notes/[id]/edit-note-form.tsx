"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function EditNoteForm({ note }: { note: any }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);
        const data = {
            title: formData.get("title"),
            content: formData.get("content"),
            status: formData.get("status"),
        };

        try {
            const res = await fetch(`/api/notes/${note.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error("Failed");
            router.push("/dashboard/notes");
            router.refresh();
        } catch {
            setError("Failed to update");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm("Are you sure?")) return;
        try {
            await fetch(`/api/notes/${note.id}`, { method: "DELETE" });
            router.push("/dashboard/notes");
            router.refresh();
        } catch {
            setError("Failed to delete");
        }
    };

    return (
        <div className="space-y-6">
            {error && <div className="text-red-500">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Title</label>
                    <input name="title" defaultValue={note.title} required className="w-full p-2 border rounded bg-background" />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Content</label>
                    <textarea name="content" defaultValue={note.content} required rows={5} className="w-full p-2 border rounded bg-background" />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Status</label>
                    <select name="status" defaultValue={note.status} className="w-full p-2 border rounded bg-background">
                        <option value="Draft">Draft</option>
                        <option value="Published">Published</option>
                    </select>
                </div>
                <div className="flex gap-4">
                    <button type="submit" disabled={loading} className="bg-primary text-primary-foreground px-4 py-2 rounded">
                        {loading ? "Saving..." : "Update Note"}
                    </button>
                    <button type="button" onClick={handleDelete} className="bg-destructive text-destructive-foreground px-4 py-2 rounded">
                        Delete
                    </button>
                </div>
            </form>
        </div>
    );
}
