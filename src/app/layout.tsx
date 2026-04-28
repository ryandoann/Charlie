import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";

export const metadata: Metadata = {
  title: "HealthOS — your personal health analyst",
  description:
    "Track, analyze, and improve your sleep, recovery, training, diet, and goals with an AI coach.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-bg text-ink">
        <div className="flex">
          <Sidebar />
          <main className="flex-1 min-w-0 p-5 md:p-8 max-w-[1400px] mx-auto w-full">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
