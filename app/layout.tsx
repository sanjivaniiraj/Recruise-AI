import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Recruise AI — Make your next move clearer",
  description: "An explainable resume-to-role matching workbench. Find skill gaps and improve your application with evidence-backed suggestions.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}