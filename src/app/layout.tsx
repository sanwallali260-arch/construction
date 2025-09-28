import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "StoneBridge Construction",
  description: "Professional construction & contracting services",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen flex flex-col">
        <header className="bg-slate-800 text-white">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-orange-500 w-10 h-10 rounded-full flex items-center justify-center font-bold">S</div>
              <div>
                <h1 className="text-lg font-semibold">StoneBridge Construction</h1>
                <p className="text-xs text-slate-300">Building with integrity</p>
              </div>
            </div>

            <nav className="space-x-6 text-sm">
              <Link href="/" className="hover:underline">Home</Link>
              <Link href="/services" className="hover:underline">Services</Link>
              <Link href="/projects" className="hover:underline">Projects</Link>
              <Link href="/contact" className="hover:underline">Contact</Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">
          <div className="max-w-6xl mx-auto px-6 py-10">{children}</div>
        </main>

        <footer className="bg-slate-900 text-slate-300">
          <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>© {new Date().getFullYear()} StoneBridge Construction — All rights reserved.</p>
            <p className="mt-3 md:mt-0">Phone: +1 (555) 321-0000 · Email: info@stonebridge.com</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
