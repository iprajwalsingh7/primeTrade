"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/Input";

interface Note {
    id: string;
    title: string;
    content: string;
    status: string;
    createdAt: string;
}

export default function NotesPage() {
    const [notes, setNotes] = useState<Note[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const res = await fetch("/api/notes");
                if (res.ok) {
                    const data = await res.json();
                    setNotes(data);
                }
            } catch (error) {
                console.error("Failed to fetch notes", error);
            } finally {
                setLoading(false);
            }
        };
        fetchNotes();
    }, []);

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Trade Notes</h1>
                <Link href="/dashboard/notes/new" className="bg-primary text-primary-foreground px-4 py-2 rounded hover:opacity-90">
                    New Note
                </Link>
            </div>
            <div className="mb-4">
                <Input
                    type="text"
                    placeholder="Search notes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            {loading ? (
                <p>Loading notes...</p>
            ) : (
                <div className="grid gap-4">
                    {filteredNotes.map((note) => (
                        <Link key={note.id} href={`/dashboard/notes/${note.id}`} className="block border p-4 rounded hover:bg-secondary/10 hover:border-primary/50 transition-colors">
                            <h2 className="text-xl font-semibold">{note.title}</h2>
                            <p className="text-muted-foreground truncate">{note.content}</p>
                            <div className="mt-2 flex gap-2">
                                <span className="text-xs bg-secondary px-2 py-1 rounded text-secondary-foreground">{note.status}</span>
                                <span className="text-xs text-muted-foreground">{new Date(note.createdAt).toLocaleDateString()}</span>
                            </div>
                        </Link>
                    ))}
                    {filteredNotes.length === 0 && <p className="text-muted-foreground">No notes found.</p>}
                </div>
            )}
        </div>
    );
}
