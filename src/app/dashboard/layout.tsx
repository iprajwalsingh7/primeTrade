import Link from "next/link";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen">
            <aside className="w-64 bg-secondary p-4 flex flex-col gap-4">
                <h2 className="text-xl font-bold mb-4">PrimeTrade</h2>
                <nav className="flex flex-col gap-2">
                    <Link href="/dashboard" className="p-2 hover:bg-secondary-foreground/10 rounded">
                        Dashboard
                    </Link>
                    <Link href="/dashboard/notes" className="p-2 hover:bg-secondary-foreground/10 rounded">
                        Trade Notes
                    </Link>
                </nav>
            </aside>
            <main className="flex-1 p-8 bg-background">
                {children}
            </main>
        </div>
    );
}
