import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EngageBoost — Auto-Engagement Tools for Social Platforms",
  description: "Automated engagement tools that boost visibility through strategic self-interactions and timing. Built for content creators and marketers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2492a9bf-3635-4ec3-b369-42ed84567e6c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
