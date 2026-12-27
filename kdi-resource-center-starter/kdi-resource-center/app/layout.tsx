import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KDI Resource Center | IPM LAMPUNG",
  description: "Pusat sumber belajar, pengembangan dai pelajar, dan kaderisasi dakwah IPM LAMPUNG."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
