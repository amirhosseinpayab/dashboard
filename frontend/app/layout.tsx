import Providers from "./providers";
import "./globals.css";

import { Vazirmatn } from "next/font/google";

const vazir = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazir",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${vazir.className} bg-slate-100`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
