import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["200", "300", "400", "500", "700", "800", "900"],
  variable: "--font-tajawal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "أصول التميز للدعاية والإعلان | حلول إعلانية متكاملة",
  description:
    "أصول التميز للدعاية والإعلان - شريكك الإبداعي لحلول الدعاية والإعلان المتكاملة. تصميم، طباعة، لوحات إعلانية، حروف بارزة، وهوية بصرية احترافية.",
  keywords: [
    "دعاية وإعلان",
    "تصميم",
    "طباعة",
    "لوحات إعلانية",
    "حروف بارزة",
    "هوية بصرية",
    "أصول التميز",
  ],
  openGraph: {
    title: "أصول التميز للدعاية والإعلان",
    description: "شريكك الإبداعي لحلول الدعاية والإعلان المتكاملة",
    type: "website",
    locale: "ar_SA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={tajawal.variable} suppressHydrationWarning>
      <body className="font-sans antialiased bg-bg text-text min-h-screen" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

