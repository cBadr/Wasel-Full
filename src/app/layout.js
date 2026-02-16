import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
});

export const metadata = {
  title: "واصل للخدمات الإعلانية المتكاملة",
  description: "شركة واصل للخدمات الإعلانية المتكاملة - شريكك في النجاح الرقمي",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.className} antialiased bg-background text-foreground flex flex-col min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
