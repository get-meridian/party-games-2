import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Party Games — real-time multiplayer mini-games",
  description: "Quick, real-time multiplayer mini-games. Pick a game, share a room code, play in seconds.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Runs synchronously before first paint to restore saved theme without flash */}
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}` }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
