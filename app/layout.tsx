import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Recruise — Resume evidence, not guesswork",
  description: "Compare a resume with a target role and see which requirements are supported by direct evidence.",
  applicationName: "Recruise",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}