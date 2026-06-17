import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Calculator",
    description: "kalkulyator NEXT.js texnologiyasida yaratilgan App.",

    openGraph: {
        title: "Calculator",
        description: "kalkulyator NEXT.js texnologiyasida yaratilgan App.",
        siteName: "Umidjon team",
        locale: "uz_UZ",
        type: "website",
    },

    twitter: {
        card: "summary_large_image",
        title: "Calculator",
        description: "kalkulyator NEXT.js texnologiyasida yaratilgan App.",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="uz">
            <body>{children}</body>
        </html>
    );
}