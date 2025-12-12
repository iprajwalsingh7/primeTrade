import { cookies } from "next/headers";
import { jwtVerify } from "jose";

export async function getCurrentUser() {
    const token = cookies().get("token")?.value;
    if (!token) return null;
    try {
        const secret = new TextEncoder().encode(process.env.JWT_SECRET || "secret");
        const { payload } = await jwtVerify(token, secret);
        return payload as { userId: string; email: string };
    } catch {
        return null;
    }
}
