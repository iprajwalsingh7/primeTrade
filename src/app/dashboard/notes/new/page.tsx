"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewNotePage() {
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
            const res = await fetch("/api/notes", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || errorData.details || "Failed to create note");
            }

            router.push("/dashboard/notes");
            router.refresh();
        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">New Trade Note</h1>
            {error && <div className="bg-destructive text-destructive-foreground p-3 rounded mb-4">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Title</label>
                    <input name="title" required className="w-full p-2 border rounded bg-background" />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Content</label>
                    <textarea name="content" required rows={5} className="w-full p-2 border rounded bg-background" />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Status</label>
                    <select name="status" className="w-full p-2 border rounded bg-background">
                        <option value="Draft">Draft</option>
                        <option value="Published">Published</option>
                    </select>
                </div>
                <button disabled={loading} className="bg-primary text-primary-foreground px-4 py-2 rounded hover:opacity-90 disabled:opacity-50">
                    {loading ? "Saving..." : "Save Note"}
                </button>
            </form>
        </div>
    );
}
