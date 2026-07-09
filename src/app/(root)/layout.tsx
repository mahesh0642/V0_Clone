import { onBoardUser } from "@/features/auth/actions";


export default async function RootGroupLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    try {
        await onBoardUser();
    } catch (err) {
        // Prevent onboarding errors from crashing the entire page render.
        // Log to server console so developers can inspect the root cause.
        // Common causes: Clerk not configured, prisma DB unavailable.
        // Returning children ensures the page still renders.
        // eslint-disable-next-line no-console
        console.error("onBoardUser error:", err);
    }

    return children;
}