"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { z } from "zod";

const loginSchema = z.object({
    email: z.string().email({ message: "Invalid email address" }),
    password: z.string().min(1, { message: "Password is required" }),
});

export default function LoginPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({ email: "", password: "" });
    const [submissionError, setSubmissionError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrors({ email: "", password: "" });
        setSubmissionError("");
        setIsSubmitting(true);

        const result = loginSchema.safeParse(formData);

        if (!result.success) {
            const newErrors = { email: "", password: "" };
            for (const issue of result.error.issues) {
                if (issue.path[0] in newErrors) {
                    newErrors[issue.path[0] as keyof typeof newErrors] = issue.message;
                }
            }
            setErrors(newErrors);
            setIsSubmitting(false);
            return;
        }

        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                router.push("/dashboard");
                router.refresh();
            } else {
                const data = await res.json();
                setSubmissionError(data.error || "Invalid credentials");
            }
        } catch (error) {
            setSubmissionError("An unexpected error occurred. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
            <form onSubmit={handleSubmit} className="p-8 border rounded shadow-md w-96 space-y-4 bg-card text-card-foreground">
                <h1 className="text-2xl font-bold text-center">Login</h1>
                {submissionError && <p className="text-destructive text-sm text-center">{submissionError}</p>}

                <div className="space-y-1">
                    <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleInputChange} required className="w-full p-2 border rounded bg-background" />
                    {errors.email && <p className="text-destructive text-xs">{errors.email}</p>}
                </div>

                <div className="space-y-1">
                    <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleInputChange} required className="w-full p-2 border rounded bg-background" />
                    {errors.password && <p className="text-destructive text-xs">{errors.password}</p>}
                </div>

                <button type="submit" disabled={isSubmitting} className="w-full bg-primary text-primary-foreground p-2 rounded hover:bg-primary/90 disabled:bg-primary/50">
                    {isSubmitting ? "Signing In..." : "Sign In"}
                </button>
                <p className="text-center text-sm">Don't have an account? <Link href="/register" className="text-primary hover:underline">Register</Link></p>
            </form>
        </div>
    );
}
