import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Bank Tizimini Avtomatlashtirish",
    description: "Bank tizimini avtomatlashtirilgan NEXT.js texnologiyasida yaratilgan zamonaviy app.",

    openGraph: {
        title: "Bank Tizimini Avtomatlashtirish",
        description: "Bank tizimini avtomatlashtirilgan NEXT.js texnologiyasida yaratilgan zamonaviy app.",
        siteName: "Umidjon team",
        locale: "uz_UZ",
        type: "website",
    },

    twitter: {
        card: "summary_large_image",
        title: "Bank Tizimini Avtomatlashtirish",
        description: "Bank tizimini avtomatlashtirilgan NEXT.js texnologiyasida yaratilgan zamonaviy app.",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="uz"> {/* Sayt o'zbekcha bo'lgani uchun lang="uz" qilingani ma'qul */}
            <body>{children}</body>
        </html>
    );
}