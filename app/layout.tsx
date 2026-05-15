import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FlightFolio — Turn Pilot Logbooks into Stunning Visual Portfolios",
  description:
    "Convert your flight logbook data into interactive maps, analytics dashboards, and exportable PDF portfolios. Built for commercial pilots, flight instructors, and aviation students.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="42018ed5-e342-4424-bbf3-819282cf2c51"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
