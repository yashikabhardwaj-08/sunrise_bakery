import Link from "next/link";
import {Inter} from "next/font/google"
// @ts-expect-error CSS is processed by Next.js and has no TypeScript module declaration.
import "./globals.css";

// TODO (Task 4c): add the font with next/font.
// TODO (Task 5b): add the site-wide metadata here.

const inter = Inter({ subsets: ["latin"], display: "swap"});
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
