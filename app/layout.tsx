import Link from "next/link";
import "./globals.css";

// TODO (Task 4c): add the font with next/font.
// TODO (Task 5b): add the site-wide metadata here.

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="nav">
          <Link href="/">Menu</Link>
          <Link href="/about">About</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
