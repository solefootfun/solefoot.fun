import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "solefoot — Good soles. Great shots.",
  description: "A foot photo contest where the crowd picks the winner. Rounds are currently paused.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
