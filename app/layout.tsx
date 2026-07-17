import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TalkUI — Software that responds to what you do",
  description:
    "An experimental interface exploring contextual software dialogue without artificial intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

