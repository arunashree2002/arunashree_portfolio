import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arunashree S | ML & AI Portfolio",
  description: "Portfolio of Arunashree S – Machine Learning & AI Professional",
};

const navItems = [
  { href: "/", label: "home" },
  { href: "/skills", label: "skills" },
  { href: "/work", label: "experience" },
  { href: "/projects", label: "projects" },
  { href: "/blog", label: "learning log" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="brand">
            <div className="brand-mark">AS</div>
            <div className="brand-text-wrap">
              <span className="brand-name">arunashree s</span>
              <span className="brand-role">machine learning &amp; ai professional</span>
            </div>
          </div>
          <nav className="nav">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="main-shell">{children}</main>
        <footer className="site-footer">
          <span>© {new Date().getFullYear()} · arunashree s</span>
          <span>•</span>
          <span>machine learning · training · data</span>
        </footer>
      </body>
    </html>
  );
}
